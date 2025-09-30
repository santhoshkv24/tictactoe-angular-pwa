import { Component } from '@angular/core';
import { Level2 } from '../level2/level2';

export interface BoardCell {
  playerName: string,
  class: string
}

@Component({
  selector: 'app-level3',
  imports: [],
  templateUrl: './level3.html',
  styleUrls: ['./level3.scss']
})
export class Level3 extends Level2 {
  constructor() { 
    super();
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
