import { Component } from '@angular/core';

@Component({
  selector: 'app-level2',
  imports: [],
  templateUrl: './level2.html',
  styleUrls: ['./level2.scss']
})
export class Level2 {
  private currentPlayerIx!: number;
  private currentWinnerIx!: number;
  private playerNames: string[];
  public boardContent!: number[][];
  
  constructor() {
    this.playerNames = ['', 'X', 'O'];
    this.restart();
  }

  public getPlayerName(col: number, row: number) : string {
    if (this.boardContent[row][col] !== 0) {
      return this.playerNames[this.boardContent[row][col]];
    }

    return ""
  }

  public set(col: number, row: number) : void {
    if (this.currentWinnerIx === 0 && this.boardContent[row][col] === 0) {
      this.boardContent[row][col] = this.currentPlayerIx;
      this.currentPlayerIx = this.currentPlayerIx === 1 ? 2 : 1;
    }
  }

  public getStyle(col: number, row: number) : string {
    return `occupied-${this.getPlayerName(col, row)}`;
  }

  public restart () {
    this.boardContent = [
      [ 0, 0, 0 ],
      [ 0, 0, 0 ],
      [ 0, 0, 0 ]
    ];
    this.currentPlayerIx = 1;
    this.currentWinnerIx = 0;
  }

  /*
  * @returns Player (1 or 2) who has won, or 0 if there is no winner
  */

  public getWinnerIx() : number {
    // Check rows
    for (let row = 0; row < 3; row++) {
      if (this.boardContent[row][0] !== 0 &&
          this.boardContent[row][0] === this.boardContent[row][1] &&
          this.boardContent[row][1] === this.boardContent[row][2]) {
        return this.boardContent[row][0];
      }
    }

    // Check columns
    for (let col = 0; col < 3; col++) {
      if (this.boardContent[0][col] !== 0 &&
          this.boardContent[0][col] === this.boardContent[1][col] &&
          this.boardContent[1][col] === this.boardContent[2][col]) {
        return this.boardContent[0][col];
      }
    }

    // Check diagonals
    if (this.boardContent[0][0] !== 0 &&
        this.boardContent[0][0] === this.boardContent[1][1] &&
        this.boardContent[1][1] === this.boardContent[2][2]) {
      return this.boardContent[0][0];
    }

    if (this.boardContent[0][2] !== 0 &&
        this.boardContent[0][2] === this.boardContent[1][1] &&
        this.boardContent[1][1] === this.boardContent[2][0]) {
      return this.boardContent[0][2];
    }

    // Check for draw: if all cells are filled and no winner
    const isBoardFull = this.boardContent.every(row => row.every(cell => cell !== 0));
    if (isBoardFull) {
      return -1; // Indicate draw with -1
    }
    return 0;
  }

  public get winnerName() : string {
    this.currentWinnerIx = this.getWinnerIx();
    if (this.currentWinnerIx !== 0 && this.currentWinnerIx !== -1) {
      return this.playerNames[this.currentWinnerIx];
    } else if (this.currentWinnerIx === -1) {
      return 'None, it\'s a draw';
    } else {
      return '';
    }
  }
}

