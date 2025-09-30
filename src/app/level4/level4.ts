import { Component } from '@angular/core';
import { Board } from './board';
import { BoardCell } from '../level3/level3';

@Component({
  selector: 'app-level4',
  imports: [],
  templateUrl: './level4.html',
  styleUrl: './level4.scss'
})
export class Level4 {
  private playerNames: string[];

  constructor(public board: Board) {
      this.playerNames = ['', 'X', 'O'];
  }

  public getPlayerName(col: number, row: number) : string {
    if (this.board.boardContent[row][col] !== 0) {
      return this.playerNames[this.board.boardContent[row][col]];
    }

    return ""
  }

  public getStyle(col: number, row: number) : string {
    return `occupied-${this.getPlayerName(col, row)}`;
  }

  public get winnerName() : string {
    this.board.currentWinnerIx = this.board.getWinnerIx();
    if (this.board.currentWinnerIx !== 0 && this.board.currentWinnerIx !== -1) {
      return this.playerNames[this.board.currentWinnerIx];
    } else if (this.board.currentWinnerIx === -1) {
      return 'None, it\'s a draw';
    } else {
      return '';
    }
  }

  public getCells(): BoardCell[][] {
    const result: BoardCell[][] = [];
    for(let row = 0; row < 3; row++) {
      result.push([])
      for(let col = 0; col < 3; col++) {
        result[row][col] = {
          playerName: this.getPlayerName(col, row),
          class: this.getStyle(col, row)
        }
      }
    }
    return result; 
  }
}
