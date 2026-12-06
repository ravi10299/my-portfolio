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
      summary:
        'My current focus is Java full-stack development with Spring Boot and Angular. I practice implementing Java solutions, designing REST endpoints, and discussing design choices in technical evaluations.',
      details: [],
    },
    {
      dates: 'Nov 2023 – Jul 2026',
      title: 'Java Full Stack Developer',
      company: 'Hindsol Software Pvt. Ltd.',
      location: 'Varanasi, India',
      summary:
        'Built web application features across the stack, from Angular and React interfaces to Spring Boot services backed by MySQL and Oracle.',
      details: [
        'Developed REST endpoints with Spring MVC and Spring Boot, then tested and documented request and response behavior in Postman.',
        'Implemented JWT authentication with Spring Security and integrated MySQL using JPA and Hibernate.',
        'Refined Hibernate entity mappings and database queries, and reviewed application changes with the team in GitHub.',
      ],
    },
  ];
}
