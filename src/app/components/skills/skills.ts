import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  readonly groups = [
    {
      title: 'Backend',
      items: ['Java', 'Spring Boot', 'Spring MVC', 'Spring Security', 'REST APIs', 'WebSocket'],
    },
    { title: 'Frontend', items: ['Angular', 'TypeScript', 'RxJS', 'React', 'HTML', 'CSS'] },
    { title: 'Data', items: ['MySQL', 'Oracle', 'JPA', 'Hibernate', 'Flyway'] },
    { title: 'Tools', items: ['Git', 'GitHub', 'Maven', 'Postman', 'IntelliJ IDEA', 'VS Code'] },
  ];
}
