import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Cache } from 'cache-manager';
export declare class TrackingGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private cacheManager;
    server: Server;
    constructor(cacheManager: Cache);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleUpdateLocation(data: {
        taskId: string;
        runnerId: string;
        lat: number;
        lng: number;
    }, client: Socket): Promise<void>;
    handleTrackTask(data: {
        taskId: string;
    }, client: Socket): {
        event: string;
        data: {
            taskId: string;
        };
    };
}
