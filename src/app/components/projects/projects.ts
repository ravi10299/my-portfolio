import { Component } from '@angular/core';

import { PointerTilt } from '../../directives/pointer-tilt';

interface Project {
  title: string;
  image: string;
  cover?: string;
  category: string;
  color: string;
  alt: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
}

@Component({
  selector: 'app-projects',
  imports: [PointerTilt],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      title: 'BuyNest',
      image: 'buynest-seller.webp',
      cover: 'unnamed.jpg',
      category: 'E-commerce',
      color: '#7f648b',
      alt: 'BuyNest seller sign-up page with navigation and registration fields',
      description:
        'Shoppers can search the catalog and add products to a guest cart. Sellers sign in to manage their listings in a separate Angular workspace.',
      tech: ['Angular', 'TypeScript', 'RxJS', 'JSON Server'],
      github: 'https://github.com/ravi10299/BuyNest',
      demo: 'https://buy-nest-orcin.vercel.app/home',
    },
    {
      title: 'Real-Time Chat Application',
      image: 'chat-application.png',
      category: 'Messaging',
      color: '#716abb',
      alt: 'Two chat clients exchanging messages',
      description:
        'Messages appear in connected browsers as soon as another user sends them. A Java server pushes each update over a WebSocket connection.',
      tech: ['Java', 'Spring MVC', 'WebSocket'],
      github: 'https://github.com/ravi10299/Real-Time-Chat-Application',
    },
    {
      title: 'Movies Explorer',
      image: 'movies-explorer.webp',
      category: 'Movie discovery',
      color: '#515e9c',
      alt: 'Movies Explorer project preview',
      description:
        'A React app for browsing movies, searching by title, and viewing ratings, release dates, and summaries.',
      tech: ['React', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/ravi10299/Movies-Explorers-/',
      demo: 'https://ravi10299.github.io/Movies-Explorers-/',
    },
    {
      title: 'TextUtils',
      image: 'text-utils.webp',
      category: 'Text processing',
      color: '#49887d',
      alt: 'TextUtils text editor and analysis tools',
      description:
        'A browser tool for formatting text and checking word and character counts as you type.',
      tech: ['React', 'JavaScript', 'Tailwind CSS'],
      github: 'https://github.com/ravi10299/textutils-text-app',
      demo: 'https://ravi10299.github.io/textutils-text-app/',
    },
    {
      title: 'Rock Paper Scissors',
      image: 'rock-paper-scissors.webp',
      category: 'Browser game',
      color: '#875e9c',
      alt: 'Rock Paper Scissors game preview',
      description: 'A browser game with a computer opponent and a running score.',
      tech: ['React', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/ravi10299/rack-paper-scissors-game/',
      demo: 'https://ravi10299.github.io/rack-paper-scissors-game/',
    },
  ];
}
