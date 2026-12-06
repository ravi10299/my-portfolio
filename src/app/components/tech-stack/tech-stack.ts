import { Component } from '@angular/core';
import { PointerTilt } from '../../directives/pointer-tilt';

@Component({
  selector: 'app-tech-stack',
  imports: [PointerTilt],
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.css',
})
export class TechStack {
  readonly technologies = [
    {
      id: 'java',
      name: 'Java',
      tone: '#ff9857',
      description: 'Business logic and backend services.',
    },
    {
      id: 'spring-boot',
      name: 'Spring Boot',
      tone: '#91d75b',
      description: 'REST APIs, authentication and persistence.',
    },
    {
      id: 'angular',
      name: 'Angular',
      tone: '#fa669f',
      description: 'Reactive forms and data-driven interfaces.',
    },
    {
      id: 'react',
      name: 'React',
      tone: '#62dcf5',
      description: 'Reusable components and responsive views.',
    },
  ];
  readonly depths = [1, 3, 5, 7];
}
