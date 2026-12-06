import { Component } from '@angular/core';
import { Sculpture } from '../sculpture/sculpture';

@Component({
  selector: 'app-hero',
  imports: [Sculpture],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {}
