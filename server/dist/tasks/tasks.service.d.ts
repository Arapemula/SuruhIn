import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
export declare class TasksService {
    private tasksRepository;
    constructor(tasksRepository: Repository<Task>);
    create(taskData: Partial<Task>, taskerId: string): Promise<Task>;
    findNearby(lat: number, lng: number, radiusKm?: number): Promise<Task[]>;
    applyForTask(taskId: string, runnerId: string): Promise<Task>;
}
