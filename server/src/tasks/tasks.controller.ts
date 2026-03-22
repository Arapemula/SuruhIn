import { Controller, Get, Post, Body, Req, UseGuards, Query, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { AuthGuard } from '@nestjs/passport';

@UseGuards(AuthGuard('jwt'))
@Controller('tasks')
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post()
  createTask(@Body() body: any, @Req() req: any) {
    const locationStr = `POINT(${body.lng} ${body.lat})`;
    return this.tasksService.create({ ...body, location: locationStr }, req.user.userId);
  }

  @Get('nearby')
  getNearbyTasks(@Query('lat') lat: number, @Query('lng') lng: number, @Query('radius') radius: number) {
    return this.tasksService.findNearby(lat, lng, radius || 3);
  }

  @Post(':id/apply')
  applyForTask(@Param('id') id: string, @Req() req: any) {
    return this.tasksService.applyForTask(id, req.user.userId);
  }
}
