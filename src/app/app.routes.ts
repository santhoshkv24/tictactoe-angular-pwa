import { Routes } from '@angular/router';
import { Level1 } from './level1/level1';
import { Level2 } from './level2/level2';
import { Level3 } from './level3/level3';
import { Level4 } from './level4/level4';
import { Level5 } from './level5/level5';

export const routes: Routes = [
    { path: '', pathMatch: 'full', redirectTo: 'level1'},
    { path: 'level1', component: Level1 },
    { path: 'level2', component: Level2 },
    { path: 'level3', component: Level3 },
    { path: 'level4', component: Level4 },
    { path: 'level5', component: Level5 },
];
