import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Inject } from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';

@WebSocketGateway({ cors: true })
export class TrackingGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) {}

  handleConnection(client: Socket) {
    // Client connected
  }

  handleDisconnect(client: Socket) {
    // Client disconnected
  }

  // Runner sends their current location periodically
  @SubscribeMessage('updateLocation')
  async handleUpdateLocation(
    @MessageBody() data: { taskId: string; runnerId: string; lat: number; lng: number },
    @ConnectedSocket() client: Socket,
  ) {
    // 1. Save to Redis with 60s TTL (as per SRS) to avoid spamming PostgreSQL Database
    await this.cacheManager.set(`runner_loc_${data.taskId}`, { lat: data.lat, lng: data.lng }, 60000);

    // 2. Broadcast to anyone tracking this specific task (e.g. the Tasker)
    this.server.to(`task_${data.taskId}`).emit('locationUpdated', {
      runnerId: data.runnerId,
      lat: data.lat,
      lng: data.lng,
      timestamp: new Date().toISOString(),
    });
  }

  // Tasker joins a Socket room to track a specific task on the map
  @SubscribeMessage('trackTask')
  handleTrackTask(
    @MessageBody() data: { taskId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`task_${data.taskId}`);
    return { event: 'trackingStarted', data: { taskId: data.taskId } };
  }
}
