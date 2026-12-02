import { makeBanner } from './images';

const GITHUB_USER = 'oadeyemi85';
export const githubUrl = `https://github.com/${GITHUB_USER}`;
export const contactEmail = 'oadeyemi85@academic.rrc.ca';

/* ---------- Basic information ---------- */
export const profile = {
  name: 'Olukayode Adeyemi',
  tagline: 'Web development student building practical applications with React, Rails and PHP',
  bio:
    'My coursework spans Rails trail, store and CRM applications, a PHP and MySQL movie catalogue, ' +
    'and a charity website, alongside React component libraries and CI/CD projects. I enjoy turning ' +
    'ideas into practical, tested applications and making their code easy to explore.',
  facts: [
    { label: 'Name', value: 'Olukayode Adeyemi' },
    { label: 'Program', value: 'Web Development (course WEBD-3012)' },
    { label: 'Focus', value: 'React, TypeScript, testing and CI/CD' },
    { label: 'GitHub', value: githubUrl },
    { label: 'Email', value: contactEmail },
  ],
  heroImage: makeBanner('', '#1d4ed8', '#7c3aed'),
};

/* ---------- Work ---------- */
export interface WorkItem {
  title: string;
  description: string;
  image: string;
  link: string;
  techList: string[];
}

export const work: WorkItem[] = [
  {
    title: 'Assignment 11: Dockerized React App',
    description:
      'A Create React App starter running in a Node Docker container, serving the required "Codin 1" ' +
      'heading on port 7775 as a consistent development environment.',
    image: makeBanner('React + Docker', '#0ea5e9', '#2563eb'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment11`,
    techList: ['React', 'Create React App', 'Docker', 'Node.js'],
  },
  {
    title: 'Assignment 12: UI Garden Component Library',
    description:
      'A Create React App and TypeScript library of 13 reusable styled-components, documented with ' +
      'Default and Disabled Storybook stories, tested with Jest and React Testing Library, and ' +
      'served as a Docker production build on port 8083.',
    image: makeBanner('UI Garden', '#0ea5e9', '#6366f1'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment12`,
    techList: ['React', 'TypeScript', 'styled-components', 'Storybook', 'Jest', 'Docker'],
  },
  {
    title: 'Assignment 13: Build Checks and CI/CD',
    description:
      'Extended UI Garden with a Husky pre-commit quality gate and GitHub Actions checks for ' +
      'Prettier, ESLint and tests, then built and served the production app with Docker on port 8018.',
    image: makeBanner('CI/CD', '#f97316', '#dc2626'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment13`,
    techList: ['Husky', 'ESLint', 'Prettier', 'GitHub Actions', 'Docker'],
  },
  {
    title: 'Assignment 14: This Portfolio Site',
    description:
      'A multi-page portfolio built from the component library: React Router for navigation, ' +
      'every page assembled from library components, and a multi-stage Docker build served by nginx.',
    image: makeBanner('Portfolio', '#7c3aed', '#db2777'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment14`,
    techList: ['React', 'React Router', 'TypeScript', 'Storybook', 'Docker', 'nginx'],
  },
  {
    title: 'Intro to Rails: Trail Finder',
    description:
      'A Rails trail directory for searching trails and parks, filtering by Ontario region or trail ' +
      'feature, browsing paginated results, viewing trail details and exploring map markers.',
    image: makeBanner('Trail Finder', '#15803d', '#0f766e'),
    link: `${githubUrl}/Intro-to-Rails-Project`,
    techList: ['Ruby', 'Ruby on Rails', 'Active Record'],
  },
  {
    title: 'Prairie Peak Outfitters Online Store',
    description:
      'A fictional Winnipeg outdoor-gear storefront with product search and filters, a session cart, ' +
      'provincial tax calculations and Stripe Checkout, plus staff tools for products and orders.',
    image: makeBanner('Prairie Peak', '#ea580c', '#92400e'),
    link: `${githubUrl}/Prairie-Peak-Outfitters-Online-Store`,
    techList: ['Ruby', 'Ruby on Rails', 'PostgreSQL', 'Stripe Checkout', 'Active Storage'],
  },
  {
    title: 'Simple Store: Product Catalogue',
    description:
      'A Rails catalogue seeded with 300 products across 10 categories, with product listing and ' +
      'detail pages for prices, stock, descriptions and category information.',
    image: makeBanner('Simple Store', '#2563eb', '#0e7490'),
    link: `${githubUrl}/simple_store`,
    techList: ['Ruby', 'Ruby on Rails', 'SQLite', 'Active Record'],
  },
  {
    title: 'Simple CRM: Customer Directory',
    description:
      'A Rails customer directory with create, view, edit and delete workflows, customer photos, ' +
      'alphabetized and missing-email views, and an Active Admin management area.',
    image: makeBanner('Simple CRM', '#4f46e5', '#7e22ce'),
    link: `${githubUrl}/simple-crm`,
    techList: ['Ruby', 'Ruby on Rails', 'Active Admin', 'Active Storage'],
  },
  {
    title: 'MovieHub: Movie Review CMS',
    description:
      'A PHP and MySQL movie catalogue with category browsing, keyword search and pagination, ' +
      'movie details and comments; its admin area manages movies, categories, users and moderation.',
    image: makeBanner('MovieHub', '#b91c1c', '#1e293b'),
    link: `${githubUrl}/moviehub_milestone2`,
    techList: ['PHP', 'MySQL', 'PDO', 'Bootstrap'],
  },
  {
    title: 'A Dollar a Day: Charity Website',
    description:
      'A front-end charity website for food, clothing, housing and education initiatives, with a ' +
      'carousel, volunteer and contact forms, and client-side donation form validation.',
    image: makeBanner('A Dollar a Day', '#059669', '#1d4ed8'),
    link: `${githubUrl}/adollaraday.com`,
    techList: ['HTML', 'CSS', 'JavaScript'],
  },
];

/* ---------- Skills ---------- */
export const skillsDescription =
  'My coursework covers frontend and full-stack development with React and TypeScript, Ruby on Rails, ' +
  'and PHP. I like to keep code tested and formatted, and to package applications so they run consistently.';

export interface Skill {
  name: string;
  level: 'Comfortable' | 'Learning';
  usedFor: string;
}

export const languagesAndFrameworks: Skill[] = [
  { name: 'HTML and CSS', level: 'Comfortable', usedFor: 'Semantic, responsive layouts' },
  { name: 'JavaScript', level: 'Comfortable', usedFor: 'Application logic in the browser' },
  { name: 'TypeScript', level: 'Comfortable', usedFor: 'Typed props and safer refactoring' },
  { name: 'React', level: 'Comfortable', usedFor: 'Component-based user interfaces' },
  { name: 'styled-components', level: 'Comfortable', usedFor: 'Component-level styling' },
  { name: 'React Router', level: 'Learning', usedFor: 'Multi-page navigation' },
  { name: 'Ruby', level: 'Learning', usedFor: 'Rails applications and data models' },
  { name: 'Ruby on Rails', level: 'Learning', usedFor: 'Trail, store and customer-directory apps' },
  { name: 'PHP', level: 'Learning', usedFor: 'Movie catalogue and CMS features' },
  { name: 'SQL', level: 'Learning', usedFor: 'Relational data in MySQL and SQLite projects' },
];

export interface Tool {
  name: string;
  purpose: string;
}

export const tools: Tool[] = [
  { name: 'Git and GitHub', purpose: 'Version control and collaboration' },
  { name: 'Docker', purpose: 'Packaging and running production builds' },
  { name: 'GitHub Actions', purpose: 'Continuous integration checks' },
  { name: 'Husky', purpose: 'Pre-commit quality gates' },
  { name: 'ESLint and Prettier', purpose: 'Code quality and formatting' },
  { name: 'Jest and Testing Library', purpose: 'Unit and component tests' },
  { name: 'Storybook', purpose: 'Component documentation' },
  { name: 'VS Code', purpose: 'Day-to-day editor' },
];

/* ---------- Resources ---------- */
export type ResourceCategory = 'Documentation' | 'Tooling' | 'Learning';

export interface Resource {
  title: string;
  icon: string;
  summary: string;
  link: string;
  category: ResourceCategory;
}

export const resourceCategories: Array<'All' | ResourceCategory> = [
  'All',
  'Documentation',
  'Tooling',
  'Learning',
];

export const resources: Resource[] = [
  {
    title: 'React Documentation',
    icon: '⚛️',
    summary:
      'The official guides and API reference. My first stop for hooks and component patterns.',
    link: 'https://react.dev',
    category: 'Documentation',
  },
  {
    title: 'TypeScript Handbook',
    icon: '🟦',
    summary: 'Explains types, interfaces and generics, which I use to describe component props.',
    link: 'https://www.typescriptlang.org/docs/',
    category: 'Documentation',
  },
  {
    title: 'MDN Web Docs',
    icon: '🌐',
    summary: 'Reliable reference for HTML, CSS and JavaScript, including accessibility guidance.',
    link: 'https://developer.mozilla.org',
    category: 'Learning',
  },
  {
    title: 'styled-components Docs',
    icon: '💅',
    summary: 'Shows how to adapt styles based on props, which powers the disabled states.',
    link: 'https://styled-components.com/docs',
    category: 'Documentation',
  },
  {
    title: 'Storybook Docs',
    icon: '📚',
    summary: 'How to document components with stories and controls.',
    link: 'https://storybook.js.org/docs',
    category: 'Tooling',
  },
  {
    title: 'Docker Docs',
    icon: '🐳',
    summary: 'Guides for Dockerfiles, multi-stage builds and running containers.',
    link: 'https://docs.docker.com',
    category: 'Tooling',
  },
  {
    title: 'GitHub Actions Docs',
    icon: '⚙️',
    summary: 'Workflow syntax and examples for running checks on every push.',
    link: 'https://docs.github.com/en/actions',
    category: 'Tooling',
  },
  {
    title: 'Husky Docs',
    icon: '🐶',
    summary: 'Setting up git hooks so code is checked before every commit.',
    link: 'https://typicode.github.io/husky/',
    category: 'Tooling',
  },
  {
    title: 'Prettier and ESLint',
    icon: '✨',
    summary: 'Getting started guides for automatic formatting and linting.',
    link: 'https://prettier.io/docs/en/',
    category: 'Tooling',
  },
  {
    title: 'React Router Docs',
    icon: '🧭',
    summary: 'Tutorials for client-side routing, used for the pages of this site.',
    link: 'https://reactrouter.com',
    category: 'Learning',
  },
];

/* ---------- Developer setup ---------- */
export const vscodeExtensions = [
  { name: 'ESLint', purpose: 'Shows lint problems as I type and fixes them on save' },
  {
    name: 'Prettier - Code formatter',
    purpose: 'Formats files on save so the pre-commit check passes',
  },
  { name: 'Docker', purpose: 'Builds images and manages containers from the editor' },
  { name: 'GitLens', purpose: 'Shows who changed each line and when' },
  { name: 'ES7+ React/Redux/React-Native snippets', purpose: 'Quick component boilerplate' },
  { name: 'vscode-styled-components', purpose: 'Syntax highlighting inside styled-components CSS' },
];

export const vscodeSettings = `{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "editor.tabSize": 2,
  "files.eol": "\\n",
  "files.autoSave": "onFocusChange"
}`;

export const terminalSetup = {
  description:
    'I work in the integrated VS Code terminal (Ctrl + `) using PowerShell on Windows, so the editor, ' +
    'git, npm and Docker commands are all in one window. Node.js (LTS), npm, Git and Docker Desktop ' +
    'are installed system-wide.',
  commands: `node -v
npm -v
git --version
docker -v`,
  settings: `{
  "terminal.integrated.defaultProfile.windows": "PowerShell",
  "terminal.integrated.fontFamily": "'Cascadia Code', Consolas, monospace",
  "terminal.integrated.fontSize": 14
}`,
};

export const editorFont = {
  name: 'Cascadia Code',
  fallback: 'Consolas',
  description:
    'My preferred editor font is Cascadia Code with ligatures turned on, falling back to Consolas. ' +
    'Ligatures make operators such as =>, === and !== easier to read, and the font stays crisp at 15 px.',
  settings: `{
  "editor.fontFamily": "'Cascadia Code', Consolas, 'Courier New', monospace",
  "editor.fontLigatures": true,
  "editor.fontSize": 15
}`,
};
