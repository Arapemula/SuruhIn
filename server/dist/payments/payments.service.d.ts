import { Repository, DataSource } from 'typeorm';
import { Transaction } from './entities/transaction.entity';
export declare class PaymentsService {
    private transactionsRepository;
    private dataSource;
    constructor(transactionsRepository: Repository<Transaction>, dataSource: DataSource);
    fundEscrowForTask(taskId: string, taskerId: string, amount: number): Promise<Transaction>;
    releaseEscrow(taskId: string, runnerId: string): Promise<void>;
}
