/** Grouped skill inventory rendered and filtered by the Skills section. */

export interface SkillCategory {
  name: string;
  /** Inline SVG icon name registered in `core/icons.ts`. */
  icon: string;
  /** Core categories are highlighted with a badge and stronger styling. */
  primary: boolean;
  items: string[];
}

export const SKILLS: readonly SkillCategory[] = [
  {
    name: 'Backend',
    icon: 'server',
    primary: true,
    items: ['Java', 'Spring Boot', 'Spring Cloud', 'Spring Security', 'Spring Data JPA', 'Spring Batch', 'Node.js', 'Express', 'NestJS', 'Python', 'FastAPI', 'Flask'],
  },
  {
    name: 'Data & messaging',
    icon: 'database',
    primary: true,
    items: ['PostgreSQL', 'MySQL', 'MariaDB', 'Oracle', 'MongoDB', 'Redis', 'Kafka', 'RabbitMQ', 'ActiveMQ'],
  },
  {
    name: 'Architecture',
    icon: 'layers',
    primary: true,
    items: ['Microservices', 'Event-Driven Architecture', 'Distributed Systems', 'Clean Architecture', 'Design Patterns'],
  },
  {
    name: 'APIs & protocols',
    icon: 'workflow',
    primary: false,
    items: ['REST', 'OpenAPI', 'Swagger', 'gRPC', 'GraphQL', 'OpenID Connect', 'DICOM', 'PACS', 'RIS'],
  },
  {
    name: 'Security & config',
    icon: 'shield',
    primary: false,
    items: ['Keycloak', 'HashiCorp Vault', 'Consul', 'Spring Cloud Config', 'Spring Security'],
  },
  {
    name: 'DevOps & observability',
    icon: 'cloud',
    primary: false,
    items: ['Docker', 'Kubernetes', 'GitLab CI/CD', 'Jenkins', 'Nexus', 'ELK Stack', 'OpenTelemetry', 'Dozzle', 'SonarQube', 'Linux'],
  },
  {
    name: 'Testing',
    icon: 'circle-check',
    primary: false,
    items: ['JUnit 5', 'Mockito', 'AssertJ', 'Postman', 'Jest'],
  },
  {
    name: 'AI & LLM',
    icon: 'sparkles',
    primary: false,
    items: ['OpenAI API', 'Anthropic API', 'R&D and prototyping', 'Spring AI (learning)'],
  },
  {
    name: 'Frontend (secondary)',
    icon: 'code',
    primary: false,
    items: ['Angular', 'AngularJS', 'React.js', 'Redux', 'RTK Query', 'Next.js', 'TypeScript', 'JavaScript', 'HTML5 / CSS3', 'RxJS', 'Axios', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    name: 'Methods & tools',
    icon: 'users',
    primary: false,
    items: ['Agile / Scrum', 'Clean Code', 'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Jira', 'Slack', 'Microsoft Teams'],
  },
];
