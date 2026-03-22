import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3000';

let socket: Socket | null = null;

export const initSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      transports: ['websocket'],
      autoConnect: true,
    });
    
    socket.on('connect', () => {
      console.log('Connected to Tracking Gateway:', socket?.id);
    });

    socket.on('disconnect', () => {
      console.log('Disconnected from Tracking Gateway');
    });
  }
  return socket;
};

export const getSocket = () => {
  if (!socket) {
    return initSocket();
  }
  return socket;
};

// Start watching runner location and broadcasting it recursively
export const startBroadcastingLocation = (taskId: string, runnerId: string) => {
  const skt = getSocket();
  
  if (navigator.geolocation) {
    return navigator.geolocation.watchPosition(
      (position) => {
        // Send coordinate payload precisely modeled in the NestJS TrackingGateway
        skt.emit('updateLocation', {
          taskId,
          runnerId,
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => console.error('Geo error:', error),
      // Configure high accuracy for 10-30s update cycles recommended in SRS
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
    );
  } else {
    console.error('Geolocation is not supported by this browser.');
    return null;
  }
};

// Stop device GPS tracking specifically 
export const stopTracking = (watchId: number | null) => {
  if (watchId !== null && navigator.geolocation) {
    navigator.geolocation.clearWatch(watchId);
  }
};
