import { User } from '../../users/entities/user.entity';
import { Task } from '../../tasks/entities/task.entity';
export declare enum TransactionType {
    DEPOSIT = "DEPOSIT",
    WITHDRAWAL = "WITHDRAWAL",
    ESCROW = "ESCROW",
    RELEASE = "RELEASE"
}
export declare enum TransactionStatus {
    PENDING = "PENDING",
    SUCCESS = "SUCCESS",
    FAILED = "FAILED"
}
export declare class Transaction {
    id: string;
    amount: number;
    type: TransactionType;
    status: TransactionStatus;
    paymentMethod: string;
    externalReferenceId: string;
    user: User;
    task: Task;
    createdAt: Date;
    updatedAt: Date;
}
