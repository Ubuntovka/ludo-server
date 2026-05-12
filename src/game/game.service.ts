import { Injectable } from '@nestjs/common';

@Injectable()
export class GameService {
  diceRoll(): string {
    return String(Math.floor(Math.random() * 6) + 1);
  }

  board = {
    11: 0,
    12: 0,
    13: 0,
    14: 0,
    15: 0,
    16: 0,
    17: 0,
    18: 0,
    19: 0,
    20: 0,
    21: 0,
    22: 0,
    23: 0,
    24: 0,
    25: 0,
    26: 0,
    27: 0,
    28: 0,
    29: 0,
    30: 0,
    31: 0,
    32: 0,
    33: 0,
    34: 0,
    35: 0,
    36: 0,
    37: 0,
    38: 0,
    39: 0,
    40: 0,
    41: 0,
    42: 0,
    43: 0,
    44: 0,
    45: 0,
    46: 0,
    47: 0,
    48: 0,
    49: 0,
    10: 0,
  };

  // player1: number[] = [0, 0, 0, 0];
  // player2: number[] = [0, 0, 0, 0];
  // player3: number[] = [0, 0, 0, 0];
  // player4: number[] = [0, 0, 0, 0];
  players: { [key: number]: number[] } = {
    1: [0, 0, 0, 0],
    2: [0, 0, 0, 0],
  };

  playerAmount: number = 0;
  currentPlayerToMove: number = 0;

  initGame(players: number): void {
    this.playerAmount = players;
    if (players === 3) {
      this.players[3] = [0, 0, 0, 0];
    } else if (players === 4) {
      this.players[3] = [0, 0, 0, 0];
      this.players[4] = [0, 0, 0, 0];
    }
    this.currentPlayerToMove = 1;
  }
}
