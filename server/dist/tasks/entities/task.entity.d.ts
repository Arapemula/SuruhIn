import { User } from '../../users/entities/user.entity';
export declare enum TaskStatus {
    OPEN = "OPEN",
    IN_PROGRESS = "IN_PROGRESS",
    COMPLETED = "COMPLETED",
    DISPUTED = "DISPUTED"
}
export declare class Task {
    id: string;
    title: string;
    description: string;
    location: string;
    reward: number;
    status: TaskStatus;
    tasker: User;
    runner: User;
    photoEvidenceUrl: string;
    createdAt: Date;
    updatedAt: Date;
}
