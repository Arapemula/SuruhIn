import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Transaction, TransactionType, TransactionStatus } from './entities/transaction.entity';
import { User } from '../users/entities/user.entity';
import { Task, TaskStatus } from '../tasks/entities/task.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Transaction)
    private transactionsRepository: Repository<Transaction>,
    private dataSource: DataSource,
  ) {}

  async fundEscrowForTask(taskId: string, taskerId: string, amount: number): Promise<Transaction> {
    const tx = this.transactionsRepository.create({
      amount: amount,
      type: TransactionType.ESCROW,
      status: TransactionStatus.PENDING,
      paymentMethod: 'QRIS',
      task: { id: taskId } as Task,
      user: { id: taskerId } as User,
      externalReferenceId: `QRIS-${Date.now()}` // Mock Gateway Generation
    });
    
    // In production: Connect to Xendit/Midtrans API to generate and return payment link
    return this.transactionsRepository.save(tx);
  }

  // Called when Proof of Work is approved by Tasker
  async releaseEscrow(taskId: string, runnerId: string): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const escrowTx = await queryRunner.manager.findOne(Transaction, {
        where: { task: { id: taskId }, type: TransactionType.ESCROW, status: TransactionStatus.SUCCESS }
      });
      if (!escrowTx) throw new BadRequestException('No successful escrow found for this task');

      // 1. Add funds to runner's wallet
      const runner = await queryRunner.manager.findOne(User, { where: { id: runnerId } });
      if (!runner) throw new BadRequestException('Runner not found');

      runner.walletBalance = Number(runner.walletBalance) + Number(escrowTx.amount);
      await queryRunner.manager.save(runner);

      // 2. Record the release transaction
      const releaseTx = queryRunner.manager.create(Transaction, {
        amount: escrowTx.amount,
        type: TransactionType.RELEASE,
        status: TransactionStatus.SUCCESS,
        task: { id: taskId } as Task,
        user: { id: runnerId } as User,
      });
      await queryRunner.manager.save(releaseTx);

      // 3. Mark the overall task as completed securely
      await queryRunner.manager.update(Task, taskId, { status: TaskStatus.COMPLETED });

      await queryRunner.commitTransaction();
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }
}
