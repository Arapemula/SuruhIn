import { TasksService } from './tasks.service';
export declare class TasksController {
    private tasksService;
    constructor(tasksService: TasksService);
    createTask(body: any, req: any): Promise<import("./entities/task.entity").Task>;
    getNearbyTasks(lat: number, lng: number, radius: number): Promise<import("./entities/task.entity").Task[]>;
    applyForTask(id: string, req: any): Promise<import("./entities/task.entity").Task>;
}
