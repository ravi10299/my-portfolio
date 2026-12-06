import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  readonly roles = [
    {
      dates: 'Aug 2026 – Present',
      title: 'Senior Systems Engineer',
      company: 'Infosys Limited',
      location: 'Pune, India',
      details: [],
    },
    {
      dates: 'Nov 2023 – Jul 2026',
      title: 'Java Full Stack Developer',
      company: 'Hindsol Software Pvt. Ltd.',
      location: 'Varanasi, India',
      details: [
        'Built REST APIs with Spring Boot and responsive application screens with Angular.',
        'Implemented JWT authentication with Spring Security and integrated MySQL using JPA and Hibernate.',
        'Optimized database queries and collaborated on application changes using Git and GitHub.',
      ],
    },
  ];
}
