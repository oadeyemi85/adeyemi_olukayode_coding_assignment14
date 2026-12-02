import { makeBanner } from './images';

const GITHUB_USER = 'oadeyemi85';
export const githubUrl = `https://github.com/${GITHUB_USER}`;
export const contactEmail = 'oadeyemi85@academic.rrc.ca';

/* ---------- Basic information ---------- */
export const profile = {
  name: 'Olukayode Adeyemi',
  tagline: 'Web development student building tested, documented and deployable React applications',
  bio:
    'I am a web development student who enjoys turning small, reusable pieces into complete ' +
    'applications. This portfolio collects my coursework so far: a React and TypeScript component ' +
    'library documented in Storybook, an automated code-quality pipeline with Husky and GitHub ' +
    'Actions, and Docker containers that ship each project as a production build.',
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
    title: 'UI Garden Component Library',
    description:
      'A library of 13 reusable React components (Button, Table, Dropdown, Card and more) styled ' +
      'with styled-components, documented in Storybook with default and disabled states, and ' +
      'packaged in a Docker container.',
    image: makeBanner('UI Garden', '#0ea5e9', '#6366f1'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment12`,
    techList: ['React', 'TypeScript', 'styled-components', 'Storybook', 'Docker'],
  },
  {
    title: 'Component Test Suite',
    description:
      'Unit tests for every component that check it is visible and that the background colour ' +
      'and cursor change in the disabled state, using Jest, React Testing Library and jest-dom.',
    image: makeBanner('Tests', '#16a34a', '#0d9488'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment12`,
    techList: ['Jest', 'React Testing Library', 'TypeScript'],
  },
  {
    title: 'Build Checks Pipeline',
    description:
      'A quality gate that runs Prettier, ESLint and the tests in a Husky pre-commit hook and ' +
      'repeats them in GitHub Actions, so broken code cannot be committed or merged unnoticed.',
    image: makeBanner('CI/CD', '#f97316', '#dc2626'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment13`,
    techList: ['Husky', 'ESLint', 'Prettier', 'GitHub Actions', 'Docker'],
  },
  {
    title: 'This Portfolio Site',
    description:
      'A multi-page portfolio built from the component library: React Router for navigation, ' +
      'every page assembled from library components, and a multi-stage Docker build served by nginx.',
    image: makeBanner('Portfolio', '#7c3aed', '#db2777'),
    link: `${githubUrl}/adeyemi_olukayode_coding_assignment14`,
    techList: ['React', 'React Router', 'TypeScript', 'Storybook', 'Docker', 'nginx'],
  },
];

/* ---------- Skills ---------- */
export const skillsDescription =
  'I focus on the JavaScript and TypeScript ecosystem. I like to work test-first, keep code ' +
  'formatted and linted automatically, and package every project so it runs the same way on any computer.';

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
