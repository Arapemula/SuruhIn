import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Task } from '../../tasks/entities/task.entity';

export enum TransactionType {
  DEPOSIT = 'DEPOSIT', // Top up or task payment
  WITHDRAWAL = 'WITHDRAWAL', // Payout to bank
  ESCROW = 'ESCROW', // Locked for task
  RELEASE = 'RELEASE', // Escrow paid to runner
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
}

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount: number;

  @Column({ type: 'enum', enum: TransactionType })
  type: TransactionType;

  @Column({ type: 'enum', enum: TransactionStatus, default: TransactionStatus.PENDING })
  status: TransactionStatus;

  @Column({ nullable: true })
  paymentMethod: string; // e.g., QRIS, Bank Transfer

  @Column({ nullable: true, unique: true })
  externalReferenceId: string; // reference from Midtrans/Xendit

  @ManyToOne(() => User)
  user: User; // Who owns this transaction

  @ManyToOne(() => Task, { nullable: true })
  task: Task; // Related task, if any

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
