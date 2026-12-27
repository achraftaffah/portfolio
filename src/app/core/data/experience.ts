/** Work history shown in the Experience timeline. */

export interface Job {
  period: string;
  location: string;
  /** Inline SVG icon name for the company mark. */
  icon: string;
  current?: boolean;
  role: string;
  company: string;
  /** Team, product or domain the role sat in. */
  context: string;
  /** Optional one-paragraph summary; roles with highlights leave it out. */
  summary?: string;
  /** Always-visible [label, text] highlights. */
  highlights: [label: string, text: string][];
  /** Extra highlights revealed by the "Show more" disclosure. */
  more?: [label: string, text: string][];
  tags: string[];
}

export const JOBS: readonly Job[] = [
  {
    period: 'Jan 2026 – Present',
    location: 'Casablanca, Morocco',
    icon: 'heart',
    current: true,
    role: 'Backend Engineer',
    company: 'Binarios IT',
    context: 'T2S Group',
    summary: 'Technical owner of the radiotherapy module within HIS v2, the flagship multi-facility Hospital Information System.',
    highlights: [
      ['Architecture', 'architected and deployed Spring Boot microservices handling high-volume daily clinical transactions in a multi-facility environment.'],
      ['Microservices migration', 'defined clear service boundaries during the move to microservices.'],
      ['Radiotherapy module, from scratch', 'led the technical design and drafted the functional and technical specification.'],
      ['API design', 'high-performance REST APIs for admissions, scheduling, consultations, billing and document management.'],
      ['Data and performance', 'structured and optimized PostgreSQL for patient records, stays, consultations, pharmacy and laboratory results.'],
      ['Observability', 'Jenkins CI/CD, with ELK, OpenTelemetry and Dozzle for logs, traces and containers.'],
    ],
    more: [
      ['Clinical workflows', 'delivered the treatment plan creation workflow and radiotherapy (RT) session scheduling end to end.'],
      ['Interoperability', 'integrated the module with third-party systems (PACS, RIS) using the DICOM standard.'],
      ['AI and R&D', 'built proofs of concept on OpenAI and Anthropic APIs, including an intelligent custom export feature.'],
      ['Security and privacy', 'maintained healthcare data privacy in a multi-facility environment.'],
      ['Quality', 'ran code reviews and aligned API contracts with frontend and QA teams.'],
    ],
    tags: ['Java', 'Spring Boot', 'Microservices', 'REST', 'PostgreSQL', 'DICOM', 'Jenkins', 'ELK'],
  },
  {
    period: 'Aug 2024 – Dec 2025',
    location: 'Casablanca, Morocco',
    icon: 'message',
    role: 'Full Stack Engineer',
    company: 'smsmode',
    context: 'Messaging technologies',
    summary: 'Messaging platform migrated to microservices for scalability, performance and maintainability.',
    highlights: [
      ['Backend and migration', 'built and deployed features with Java, Spring Boot, Spring Cloud and Spring Security.'],
      ['Configuration and secrets', 'managed with HashiCorp Vault and Consul.'],
      ['DevOps', 'GitLab CI/CD pipelines, Nexus artifact management and centralized ELK logging.'],
      ['Quality', 'unit and integration tests with JUnit, Mockito and Postman, gated by SonarQube.'],
      ['Frontend', 'Angular and AngularJS interfaces, tested with Jest, consuming the REST APIs.'],
    ],
    tags: ['Spring Cloud', 'PostgreSQL', 'RabbitMQ', 'Vault', 'Consul', 'GitLab CI/CD', 'SonarQube', 'Angular'],
  },
  {
    period: 'Feb – Jul 2024',
    location: 'Casablanca, Morocco',
    icon: 'shield',
    role: 'Full Stack Intern',
    company: 'Adria Business & Technology',
    context: 'Audit module for Attijariwafa Bank',
    highlights: [
      ['Backend', 'audit module with Spring Boot, Spring Cloud, Spring Security, Keycloak, Spring Cloud Config and Spring Batch.'],
      ['Migration', 'integrated it into the existing microservices architecture and migrated legacy batch jobs.'],
      ['Frontend and quality', 'React.js, Redux and Tailwind CSS, tested with JUnit and Jest.'],
    ],
    tags: ['Spring Batch', 'Keycloak', 'Spring Cloud Config', 'React.js'],
  },
  {
    period: 'Jul – Aug 2023',
    location: 'Casablanca, Morocco',
    icon: 'credit-card',
    role: 'Full Stack Intern',
    company: 'Adria Business & Technology',
    context: 'E-banking',
    summary:
      'E-banking system with Java, Spring Boot, Spring Data JPA, Spring Security, OpenAPI, JJWT and MySQL in Scrum sprints. React.js, Redux and Tailwind frontend, tested with JUnit, Jest, AssertJ and Mockito.',
    highlights: [],
    tags: ['Java', 'Spring Boot', 'Spring Security', 'MySQL', 'React.js', 'Redux'],
  },
  {
    period: 'Jul – Aug 2022',
    location: 'Casablanca, Morocco',
    icon: 'box',
    role: 'Full Stack Intern',
    company: 'Guide Derb Omar',
    context: 'Freight transport',
    summary:
      'Freight transport web app with a Node.js, Express.js and MongoDB API and a React.js frontend, after analyzing the needs of the sector.',
    highlights: [],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'React.js'],
  },
];
