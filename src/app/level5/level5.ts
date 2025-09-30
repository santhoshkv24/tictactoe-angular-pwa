import { Component } from '@angular/core';
import { Board } from '../level4/board';
import { PlayerIntoNamePipe } from "./player-into-name-pipe";
import { PlayerNameIntoClassPipe } from "./player-name-into-class-pipe";

@Component({
  selector: 'app-level5',
  imports: [PlayerIntoNamePipe, PlayerNameIntoClassPipe],
  templateUrl: './level5.html',
  styleUrl: './level5.scss'
})
export class Level5 {
  constructor(public board: Board) { }
}
