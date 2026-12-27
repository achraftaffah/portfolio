/** Identity, contact handles and primary navigation. */

export const PERSON = {
  name: 'Achraf Taffah',
  role: 'Java & Spring Boot Backend Engineer',
  location: 'Casablanca, Morocco',
  timezone: 'GMT+1',
  email: 'taffahachraf184@gmail.com',
  phone: '+212 684-134782',
  phoneHref: 'tel:+212684134782',
  linkedin: 'https://linkedin.com/in/achraf-taffahb679a01aa',
  linkedinLabel: 'achraf-taffahb679a01aa',
  github: 'https://github.com/achraftaffah',
  githubLabel: 'achraftaffah',
  cv: 'https://drive.google.com/drive/folders/1gRe74BmHGkwrhCzu9K5OiweoPhan-EcL',
  portrait: 'img/achraf.jpg',
} as const;

export interface NavLink {
  readonly id: string;
  readonly label: string;
}

/** Section anchors shown in the header navigation (in page order). */
export const NAV_LINKS: readonly NavLink[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'performance', label: 'Performance' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
];

/** Technologies looped in the hero marquee. */
export const MARQUEE_STACK: readonly string[] = [
  'Java 21',
  'Spring Boot',
  'Spring Cloud',
  'Apache Kafka',
  'PostgreSQL',
  'Keycloak',
  'Docker',
  'Kubernetes',
  'Angular',
  'OpenTelemetry',
  'RabbitMQ',
  'DICOM',
  'Redis',
  'GitLab CI/CD',
];
