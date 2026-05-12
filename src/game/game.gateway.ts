import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
} from '@nestjs/websockets';

import { Server, Socket } from 'socket.io';
import { GameService, GameService as gs } from './game.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class GameGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  // inject service here
  constructor(private readonly gameService: GameService) {}

  handleConnection(client: Socket) {
    console.log('Client connected:', client.id);
  }

  handleDisconnect(client: Socket) {
    console.log('Client disconnected:', client.id);
  }

  @SubscribeMessage('createGame')
  handleMessage(@MessageBody() players: string) {
    console.log('Create a game. Players:', players);
    this.gameService.initGame(Number(players));
  }

  @SubscribeMessage('diceRollTrigger')
  handleDiceRollTrigger() {
    console.log('Dice Roll Triggered');

    this.server.emit('diceRollTrigger', {
      dice: this.gameService.diceRoll(),
    });
  }

  @SubscribeMessage('moveSelection')
  handleMoveSelection() {
    console.log('Dice Roll Triggered');

    this.server.emit('moveSelection', {
      player: this.gameService.currentPlayerToMove,
    });
  }
}
