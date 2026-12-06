import { Component } from '@angular/core';

interface Project {
  title: string;
  image: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
}

@Component({
  selector: 'app-projects',
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class ProjectsComponent {
  readonly projects: Project[] = [
    {
      title: 'BuyNest',
      image: 'unnamed.jpg',
      description:
        'An Angular storefront with product search, separate seller and shopper flows, and a cart that supports guest shopping. Sellers can manage their product listings.',
      tech: ['Angular', 'TypeScript', 'RxJS', 'JSON Server'],
      github: 'https://github.com/ravi10299/BuyNest',
      demo: 'https://buy-nest-orcin.vercel.app/home',
    },
    {
      title: 'Real-Time Chat Application',
      image: 'chat-application.png',
      description:
        'A Java messaging app that uses WebSockets to deliver messages between connected users in real time.',
      tech: ['Java', 'Spring MVC', 'WebSocket'],
      github: 'https://github.com/ravi10299/Real-Time-Chat-Application',
    },
    {
      title: 'Movies Explorer',
      image: 'movies-explorer.webp',
      description:
        'A React app for browsing movies, searching by title, and viewing ratings, release dates, and summaries.',
      tech: ['React', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/ravi10299/Movies-Explorers-/',
      demo: 'https://ravi10299.github.io/Movies-Explorers-/',
    },
    {
      title: 'TextUtils',
      image: 'text-utils.webp',
      description:
        'A browser tool for formatting text and checking word and character counts as you type.',
      tech: ['React', 'JavaScript', 'Tailwind CSS'],
      github: 'https://github.com/ravi10299/textutils-text-app',
      demo: 'https://ravi10299.github.io/textutils-text-app/',
    },
    {
      title: 'Rock Paper Scissors',
      image: 'rock-paper-scissors.webp',
      description: 'A browser game with a computer opponent and a running score.',
      tech: ['React', 'JavaScript', 'Bootstrap'],
      github: 'https://github.com/ravi10299/rack-paper-scissors-game/',
      demo: 'https://ravi10299.github.io/rack-paper-scissors-game/',
    },
  ];
}
