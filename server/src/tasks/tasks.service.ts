import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from './entities/task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async create(taskData: Partial<Task>, taskerId: string): Promise<Task> {
    const task = this.tasksRepository.create({
      ...taskData,
      tasker: { id: taskerId },
    });
    return this.tasksRepository.save(task);
  }

  async findNearby(lat: number, lng: number, radiusKm: number = 3): Promise<Task[]> {
    return this.tasksRepository
      .createQueryBuilder('task')
      .where('ST_DWithin(task.location::geography, ST_SetSRID(ST_MakePoint(:lng, :lat), 4326)::geography, :radiusMeters)')
      .andWhere('task.status = :status')
      .setParameters({
        lng,
        lat,
        radiusMeters: radiusKm * 1000,
        status: TaskStatus.OPEN,
      })
      .getMany();
  }

  async applyForTask(taskId: string, runnerId: string): Promise<Task> {
    const task = await this.tasksRepository.findOne({ where: { id: taskId } });
    if (!task) throw new NotFoundException('Task not found');
    if (task.status !== TaskStatus.OPEN) throw new Error('Task is no longer open');
    
    task.runner = { id: runnerId } as any;
    task.status = TaskStatus.IN_PROGRESS;
    return this.tasksRepository.save(task);
  }
}
