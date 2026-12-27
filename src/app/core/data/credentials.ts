/** Education, certifications, languages and personal interests. */

export interface EducationItem {
  period: string;
  title: string;
  school: string;
}

export const EDUCATION: readonly EducationItem[] = [
  { period: '2021 – 2024', title: 'State Engineer, Software Engineering & Distributed Computer Systems', school: 'ENSET Mohammedia' },
  { period: '2019 – 2021', title: 'Higher Technician Diploma (BTS), Multimedia & Web Design', school: 'BTS Chichaoua' },
  { period: '2018 – 2019', title: 'Baccalaureate, Mathematical / Physical Sciences', school: 'El Baroudi High School' },
];

export type CertTone = 'hr' | 'cs' | 'zk';

export interface Certification {
  /** Monogram shown in the badge. */
  mark: string;
  /** Badge colour variant. */
  tone: CertTone;
  title: string;
  issuer: string;
}

export const CERTIFICATIONS: readonly Certification[] = [
  { mark: 'H', tone: 'hr', title: 'Java', issuer: 'HackerRank · Certificate' },
  { mark: 'H', tone: 'hr', title: 'SQL', issuer: 'HackerRank · Certificate' },
  { mark: 'H', tone: 'hr', title: 'Node.js (Basic)', issuer: 'HackerRank · Certificate' },
  { mark: 'C', tone: 'cs', title: 'NDG Linux Unhatched', issuer: 'Cisco Networking Academy · Apr 2022' },
  { mark: 'Z', tone: 'zk', title: 'Kafka Speed Training', issuer: 'Zenika Maroc · Technopark Casablanca' },
  { mark: 'Z', tone: 'zk', title: 'Node.js Speed Training', issuer: 'Zenika Maroc · Technopark Casablanca' },
];

export interface Language {
  name: string;
  level: string;
  /** Dots filled out of 4. */
  score: number;
}

export const LANGUAGES: readonly Language[] = [
  { name: 'Arabic', level: 'Native', score: 4 },
  { name: 'French', level: 'Upper intermediate', score: 3 },
  { name: 'English', level: 'Intermediate', score: 2 },
];

export interface Interest {
  label: string;
  icon: string;
}

export const INTERESTS: readonly Interest[] = [
  { label: 'Podcasting', icon: 'radio' },
  { label: 'Writing', icon: 'file-text' },
  { label: 'Reading books', icon: 'book' },
  { label: 'Running', icon: 'activity' },
  { label: 'Competitive programming', icon: 'code' },
];
