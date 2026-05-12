import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  handleConnection(client: Socket) {
    console.log('Client connected:', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Client disconnected:', client.id);
  }

  diceRoll(): string {
    return String(Math.floor(Math.random() * 6) + 1);
  }

  @SubscribeMessage('message')
  handleMessage(@MessageBody() message: string) {
    console.log('Received:', message);

    if (message === 'roll a dice') {
      this.server.emit('message', {
        dice: this.diceRoll(),
      });
    }
  }
}
