# Assignment 14: Portfolio Website built with the UI Garden Component Library

![CI](https://github.com/oadeyemi85/adeyemi_olukayode_coding_assignment14/actions/workflows/ci.yml/badge.svg)

A multi-page portfolio website that highlights my coursework. It is a **Create React App (TypeScript)** site assembled from the reusable **UI Garden component library** (Assignment 12), documented in **Storybook**, protected by the **Husky + Prettier + ESLint + tests** quality gate and **GitHub Actions** pipeline (Assignment 13), and shipped as a **Docker** container that serves the production build at **http://localhost:5575** (also **http://127.0.0.1:5575**).

| Item                                      | Value                                           |
| ----------------------------------------- | ----------------------------------------------- |
| Author                                    | Olukayode Adeyemi                               |
| Docker image name                         | `adeyemi_olukayode_final_site`                  |
| **Docker container name**                 | `adeyemi_olukayode_coding_assignment14`         |
| **Docker working directory (site files)** | `/adeyemi_olukayode_final_site`                 |
| Site URL                                  | http://localhost:5575 and http://127.0.0.1:5575 |
| Storybook (inside the container)          | http://localhost:5575/storybook/                |

Commands are written for **PowerShell** (Windows) and also work in macOS/Linux terminals.

---

## 1. Quick start with Docker (localhost:5575)

Requires **Git** and Docker Desktop to be **installed and running**, plus an internet connection to clone the repository and download the build dependencies. Clone the complete repository first: the Dockerfile and README alone are not enough to build the site.

```powershell
git clone https://github.com/oadeyemi85/adeyemi_olukayode_coding_assignment14.git
cd adeyemi_olukayode_coding_assignment14
docker build -t adeyemi_olukayode_final_site .
docker run -d --name adeyemi_olukayode_coding_assignment14 -p 5575:5575 adeyemi_olukayode_final_site
```

Open **http://localhost:5575** (or **http://127.0.0.1:5575**). Storybook is at **http://localhost:5575/storybook/**.

Or with Docker Compose (same result, the container name is set in `docker-compose.yml`):

```powershell
docker compose up -d --build
```

Verify and clean up:

```powershell
docker ps --filter "name=adeyemi_olukayode_coding_assignment14"   # shows 0.0.0.0:5575->5575/tcp
docker exec adeyemi_olukayode_coding_assignment14 pwd              # /adeyemi_olukayode_final_site
docker exec adeyemi_olukayode_coding_assignment14 ls               # index.html, static, storybook, ...
docker stop adeyemi_olukayode_coding_assignment14
docker rm adeyemi_olukayode_coding_assignment14
```

If you see _"container name is already in use"_, run `docker rm -f adeyemi_olukayode_coding_assignment14` and start again. If port 5575 is busy, stop the container using it (`docker ps`).

### How the Dockerfile works

1. **builder stage** (`node:22-alpine`, `WORKDIR /adeyemi_olukayode_final_site`): `npm ci`, then **Prettier, ESLint and the unit tests run** (the image build fails if any check fails), then `npm run build` creates the **production build** of the Create React App and `npm run build-storybook` creates static Storybook.
2. **runner stage** (`nginx:alpine`, `WORKDIR /adeyemi_olukayode_final_site`): the production files are copied into the working directory and served by nginx on port **5575**. `nginx.conf` falls back to `index.html` so React Router URLs such as `/work` work when refreshed. Storybook is copied to `storybook/`.

The final image contains only static files and nginx (no Node, no source, no `node_modules`).

---

## 2. Run locally without Docker

Prerequisites: **Node.js 20.19+ (LTS)**, npm 9+, Git. After cloning and entering the repository as shown above:

```powershell
npm install
npm start            # development server at http://localhost:3000
npm run storybook    # Storybook at http://localhost:6006
```

`npm install` also installs the Husky git hooks (`git config core.hooksPath` prints `.husky/_`). A `.npmrc` sets `legacy-peer-deps=true` because Create React App 5 declares older peer ranges than React 19 and Storybook 10.

| Script                    | What it does                                  |
| ------------------------- | --------------------------------------------- |
| `npm start`               | Development server (port 3000)                |
| `npm run build`           | Production build in `build/`                  |
| `npm run storybook`       | Storybook dev server (port 6006)              |
| `npm run build-storybook` | Static Storybook in `storybook-static/`       |
| `npm run format:check`    | Prettier check                                |
| `npm run format`          | Prettier fixes formatting                     |
| `npm run lint`            | ESLint (zero warnings allowed)                |
| `npm run test:ci`         | Runs all tests once (**23 suites, 69 tests**) |
| `npm run check`           | Prettier, then ESLint, then tests             |

---

## 3. What is on the website

Navigation uses **React Router** (6 pages, active page highlighted, mobile menu button, plus a 404 page).

| Page (URL)                 | Required section(s)   | Content                                                                                                                                                                                                                                           |
| -------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home (`/`)                 | **Basic information** | Hero banner with name and tagline, "About me" text, facts table (name, program, focus, GitHub and clickable email contact), cards linking to every page                                                                                           |
| Work (`/work`)             | **Work**              | Ten projects: Rails trail finder, outdoor store, product catalogue and CRM; MovieHub PHP/MySQL CMS; A Dollar a Day charity site; and Assignments 11–14. Each has a title, description, image, GitHub link and tech list, with a technology filter |
| Skills (`/skills`)         | **Skills**            | **Description**, **languages/frameworks** (tags and a table with level and use) and **tools** (tags and a table with purpose)                                                                                                                     |
| Resources (`/resources`)   | **Resources**         | 10 resources, each with **title, icon, summary and link**; radio buttons filter by category                                                                                                                                                       |
| Developer Setup (`/setup`) | **Developer Setup**   | **VS Code setup** (extensions table and `settings.json`), **terminal setup** (PowerShell in VS Code, tool checks, settings) and **preferred editor font** (Cascadia Code with Consolas fallback)                                                  |
| Storybook (`/storybook/`)  | -                     | Static Storybook of every library component (available in the Docker image and with `npm run storybook`)                                                                                                                                          |

All content lives in one file, `src/data/portfolio.ts`, so it is easy to edit.

---

## 4. Component library and Storybook integration

The pages contain no one-off UI: everything is built from components in `src/components/`. Every component folder has `Name.tsx`, `Name.stories.tsx`, `Name.types.tsx`, `Name.tests.tsx` and `index.ts`, a **Default** and a **Disabled** story, Storybook **controls** (text, background colour, disabled) and tests for visibility and the disabled colour.

| Component                               | Origin        | Where it is used in the portfolio                                 |
| --------------------------------------- | ------------- | ----------------------------------------------------------------- |
| Button                                  | Assignment 12 | Home page cards and the 404 page navigation buttons               |
| Card                                    | Assignment 12 | "Explore the portfolio" cards on the home page                    |
| HeroImage                               | Assignment 12 | Home page banner                                                  |
| Text                                    | Assignment 12 | Bio, skills description, status messages, terminal and font text  |
| Label, Dropdown                         | Assignment 12 | Work page "Filter by technology"                                  |
| RadioButton                             | Assignment 12 | Resources page category filter                                    |
| Table, TableHeader, TableRow, TableCell | Assignment 12 | Facts table, skills tables, tools table, VS Code extensions table |
| Img                                     | Assignment 12 | Image component of the library (stories and tests)                |
| **NavBar**                              | New           | Site navigation (sticky, responsive, accessible `aria-current`)   |
| **Footer**                              | New           | Site footer                                                       |
| **Section**                             | New           | Every titled block on every page                                  |
| **WorkCard**                            | New           | Work page project cards (uses Tag)                                |
| **ResourceCard**                        | New           | Resources page cards                                              |
| **Tag**                                 | New           | Tech list and skill chips                                         |
| **CodeBlock**                           | New           | Developer Setup code and settings                                 |

Open Storybook (`npm run storybook`, or http://localhost:5575/storybook/ in Docker). Choose a component, switch between **Default** and **Disabled**, and use the **Controls** panel to change text and colours. The disabled state turns a component grey with a `not-allowed` cursor.

---

## 5. Code quality: Husky, Prettier, ESLint and tests

The Husky hook `.husky/pre-commit` runs **Prettier -> ESLint -> tests** before every commit. If any step fails the commit is **rejected**.

```powershell
git add .
git commit -m "Add feature"      # runs the 3 checks, then commits
```

To demonstrate a rejected commit, add `export const   x = {a:1,\n b:2}` to a new file `src/bad.ts`, run `git add .` and `git commit -m "test"`: Prettier fails and no commit is created. Remove the file afterwards. The same happens for an ESLint error (for example `==` instead of `===`) or a failing test.

Configuration files: `.prettierrc.json`, `.eslintrc.json` (extends `react-app`, `react-app/jest`, `prettier`), `.prettierignore`.

---

## 6. CI/CD with GitHub Actions

`.github/workflows/ci.yml` runs on **every push and pull request**, so the checks still run if the hook is bypassed (`git commit --no-verify`).

| Job                 | What it does                                                                                                               |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `quality-checks`    | `npm ci`, Prettier check, ESLint, unit tests, production build, Storybook build                                            |
| `docker-build`      | Builds the Docker image, starts the container on port 5575 and uses `curl` to check `/`, `/work` and `/storybook/` respond |
| `notify-on-failure` | Runs only on failure: adds an error annotation and a "Build failed" summary, and fails the run                             |

Evidence in GitHub: the **Actions** tab lists every run with a green check or red X for each commit, the badge at the top of this README shows the latest status, and GitHub emails the author when a run fails. Recommended: _Settings -> Branches -> Add rule for `main` -> Require status checks to pass_.

Push to GitHub (the `.github` folder must be at the repository root):

```powershell
git init
git add .
git commit -m "Assignment 14: portfolio site"
git branch -M main
git remote add origin https://github.com/oadeyemi85/adeyemi_olukayode_coding_assignment14.git
git push -u origin main
```

Create the GitHub repository **empty** (do not tick "Add a README").

---

## 7. Requirement checklist

| Requirement                                                 | Where / how to verify                                                       |
| ----------------------------------------------------------- | --------------------------------------------------------------------------- |
| Dockerized Create React App on localhost:5575               | `docker run ... -p 5575:5575`, open http://localhost:5575                   |
| Production build hosted by the Dockerfile                   | Builder stage runs `npm run build`; nginx serves `build` files              |
| Container name `adeyemi_olukayode_coding_assignment14`      | `docker run --name ...`, `docker-compose.yml`, `docker ps`                  |
| Working directory `adeyemi_olukayode_final_site`            | `WORKDIR` in both stages, `docker exec ... pwd`                             |
| Basic information, Work, Skills, Resources, Developer Setup | Section 3 table                                                             |
| Reusable components from the library                        | Section 4 table                                                             |
| Storybook configured                                        | `npm run storybook`, and `/storybook/` in the container                     |
| ESLint, Prettier, Husky                                     | Section 5                                                                   |
| GitHub Actions evidence                                     | Section 6 and the repository Actions tab                                    |
| Multi-page navigation and responsive layout                 | NavBar with 5 pages and mobile menu; layouts use CSS grid and media queries |

---

## 8. How it works (summary for the explanation)

1. **Reuse:** the portfolio is built from the library components, so the site and the library stay consistent and each part is tested in isolation. Seven components were added for portfolio needs, following the same rules as before (styled-components, Default and Disabled stories, controls, tests).
2. **Routing:** `BrowserRouter` wraps the app; `Routes` maps each URL to a page component; `NavBar` receives an `onNavigate` callback that calls React Router's `navigate`, so the library component stays independent of the router.
3. **Data-driven pages:** content is stored in `src/data/portfolio.ts` and rendered with `map`, so adding a project or resource means adding one object.
4. **Quality gate:** Husky blocks bad commits locally; GitHub Actions repeats the same checks on a clean machine; the Dockerfile repeats them again before building.
5. **Deployment:** a multi-stage Docker build compiles the site with Node and serves only static files with nginx on port 5575.

---

## 9. Troubleshooting

| Problem                                      | Fix                                                                                     |
| -------------------------------------------- | --------------------------------------------------------------------------------------- |
| `open Dockerfile: no such file or directory` | Run Docker commands from the project root where the `Dockerfile` is                     |
| `ERR_CONNECTION_REFUSED` on port 5575        | Check `docker ps`: PORTS must show `0.0.0.0:5575->5575/tcp`                             |
| Refreshing `/work` shows 404                 | Use the Docker image (nginx falls back to `index.html`), or `npm start`                 |
| `/storybook/` does not load on port 3000     | Storybook is served by `npm run storybook` (port 6006) or by the Docker image (5575)    |
| Hook does not run                            | Run `npm install` and check `git config core.hooksPath` prints `.husky/_`               |
| Commit rejected                              | Run `npm run format`, `npm run lint:fix` and `npm run test:ci`, then commit again       |
| Docker build fails at the checks step        | The build runs the same checks as the hook: fix the reported Prettier/ESLint/test error |
