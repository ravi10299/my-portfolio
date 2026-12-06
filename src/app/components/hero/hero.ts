import { Component } from '@angular/core';
import { TechStack } from '../tech-stack/tech-stack';

@Component({
  selector: 'app-hero',
  imports: [TechStack],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {}
