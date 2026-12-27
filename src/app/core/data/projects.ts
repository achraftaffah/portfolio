/** Selected work: three interactive product demos plus the enterprise case study. */

export type DemoId = 'patients' | 'enset' | 'academy';

export interface DemoMeta {
  id: DemoId;
  brand: string;
  title: string;
  /** Short badge shown on the project card and dialog. */
  label: string;
  description: string;
  points: string[];
  tags: string[];
}

/** Static copy for each demo, keyed by id. */
export const DEMOS: Record<DemoId, DemoMeta> = {
  patients: {
    id: 'patients',
    brand: 'Patient records',
    title: 'Patient Record Management SaaS',
    label: 'In production',
    description: 'SaaS platform for patient care and record management, running in a production environment.',
    points: [
      'Spring Boot and Spring Cloud services secured with Keycloak',
      'PostgreSQL and Spring Batch, payment strategy and tests',
      'React.js and Redux application',
    ],
    tags: ['Spring Boot', 'Spring Batch', 'PostgreSQL', 'Redux'],
  },
  enset: {
    id: 'enset',
    brand: 'ENSET Payments',
    title: 'Secured Payment Module',
    label: 'ENSET ERP',
    description: 'Full-stack module for student payments, with security and testing as priorities.',
    points: [
      'Spring Boot and Spring Cloud services with MySQL',
      'Spring Security and Keycloak authentication',
      'React.js interface integrated with the ERP',
    ],
    tags: ['Spring Cloud', 'Keycloak', 'MySQL', 'React.js'],
  },
  academy: {
    id: 'academy',
    brand: 'Ajincodew',
    title: 'Ajincodew Academy',
    label: 'Founder',
    description: 'Client landing page and admin panel for clients, payments and courses.',
    points: [
      'Angular and TypeScript app with RxJS',
      'Chart.js dashboards and CoreUI',
      'Supabase backend',
    ],
    tags: ['Angular', 'TypeScript', 'Supabase', 'Chart.js'],
  },
};

/** Order used by the dialog's "Next project" action. */
export const DEMO_ORDER: readonly DemoId[] = ['patients', 'enset', 'academy'];

export interface DemoScreen {
  id: string;
  label: string;
  /** Inline SVG icon name registered in `core/icons.ts`. */
  icon: string;
  /** One-line "Try this" hint for the dialog sidebar. */
  hint: string;
}

/**
 * Single source of truth for each demo's screens: the dialog thumbnails,
 * the sidebar menus and the "Try this" hints all read from here.
 */
export const DEMO_SCREENS: Record<DemoId, DemoScreen[]> = {
  patients: [
    { id: 'list', label: 'Patients', icon: 'users', hint: 'Search for “Amrani” or an allergy like “latex”, then open a record.' },
    { id: 'record', label: 'Record', icon: 'file-text', hint: 'Write a consultation note and save it. It appears at the top of the history.' },
    { id: 'schedule', label: 'Schedule', icon: 'calendar', hint: 'Pick any free slot to book the selected patient. Select it again to cancel.' },
    { id: 'billing', label: 'Billing', icon: 'credit-card', hint: 'Switch the payment method to see how the split changes, then settle the invoice.' },
  ],
  enset: [
    { id: 'fees', label: 'My fees', icon: 'file-text', hint: 'See what is due, then select Pay on an open instalment.' },
    { id: 'checkout', label: 'Checkout', icon: 'credit-card', hint: 'Pay with the sample card. The bank check asks for the code shown on screen.' },
    { id: 'receipts', label: 'Receipts', icon: 'folder', hint: 'Every payment you complete adds a receipt here. Select one to view it.' },
    { id: 'office', label: 'Finance office', icon: 'users', hint: 'Switch to the staff side: filter transactions and match pending transfers.' },
  ],
  academy: [
    { id: 'site', label: 'Landing page', icon: 'globe', hint: 'Enrol in a course as a visitor. The admin panel receives it straight away.' },
    { id: 'dash', label: 'Dashboard', icon: 'bar-chart', hint: 'Revenue and enrolments follow what you do on the other screens.' },
    { id: 'courses', label: 'Courses', icon: 'book', hint: 'Unpublish a course, then go back to the landing page: it is gone.' },
    { id: 'payments', label: 'Clients & payments', icon: 'credit-card', hint: 'Mark a payment as received and check the dashboard total.' },
  ],
};

export interface EnterpriseCaseStudy {
  title: string;
  org: string;
  paragraphs: string[];
  tags: string[];
}

/** Enterprise radiotherapy module case study shown as the wide bento card. */
export const ENTERPRISE: EnterpriseCaseStudy = {
  title: 'Oncology & Radiotherapy Module',
  org: 'Enterprise work · HIS v2 at Binarios IT',
  paragraphs: [
    'Radiotherapy module of a multi-facility hospital information system, built from scratch: treatment planning, RT session scheduling and imaging data exchange with radiology systems through DICOM.',
    'I delivered it end to end as technical owner: functional and technical spec, service design, REST APIs and PostgreSQL data model.',
  ],
  tags: ['Java', 'Spring Boot', 'Microservices', 'PostgreSQL', 'REST', 'DICOM'],
};
