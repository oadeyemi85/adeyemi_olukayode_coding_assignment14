# Assignment 14 - Portfolio site built with the UI Garden component library
# Build:  docker build -t adeyemi_olukayode_final_site .
# Run:    docker run -d --name adeyemi_olukayode_coding_assignment14 -p 5575:5575 adeyemi_olukayode_final_site
# Site:   http://localhost:5575  (Storybook: http://localhost:5575/storybook/)
# Working directory for the site files: /adeyemi_olukayode_final_site

# ==========================================
# Stage 1: quality checks and production build
# ==========================================
FROM node:22-alpine AS builder

WORKDIR /adeyemi_olukayode_final_site

# Husky hooks are for git; skip them inside the image
ENV HUSKY=0

COPY package*.json .npmrc ./
RUN npm ci

COPY . .

# Quality gate: the image will NOT build if Prettier, ESLint or a test fails
RUN npm run format:check && npm run lint && npm run test:ci

# Production build of the Create React App portfolio + static Storybook
RUN npm run build && npm run build-storybook

# ==========================================
# Stage 2: serve the production build with nginx
# ==========================================
FROM nginx:alpine AS runner

# The site files are hosted from this working directory
WORKDIR /adeyemi_olukayode_final_site

COPY --from=builder /adeyemi_olukayode_final_site/build ./
COPY --from=builder /adeyemi_olukayode_final_site/storybook-static ./storybook
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5575

CMD ["nginx", "-g", "daemon off;"]
