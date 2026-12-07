# Norathirah — Software Engineering Portfolio

A responsive personal portfolio built with **React, TypeScript and Vite**, using the light neutral / dark navy / green visual direction from the supplied portfolio video.

## Included

- Responsive navigation and mobile menu
- Hero section with a backend architecture overview
- Selected project cards
- Technical skills grouped by area
- Experience and recognition section
- Contact section with email and copy-email action
- GitHub Pages deployment configuration

## Requirements

- Node.js 20 or later
- npm
- Git

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Publish to GitHub Pages

1. Create a GitHub repository named `tira-portfolio` (or choose another name).
2. Upload/push the contents of this folder to the repository's `main` branch.
3. In `vite.config.ts`, change the base path to match your repository name:

   ```ts
   base: process.env.GITHUB_PAGES === 'true' ? '/YOUR-REPOSITORY-NAME/' : '/',
   ```

   If you use a GitHub user site repository named `YOUR-USERNAME.github.io`, use `base: '/'`.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, select **GitHub Actions**.
6. Add the workflow below as `.github/workflows/deploy.yml`.
7. Push to `main`. GitHub Actions will build and publish the site.

### GitHub Actions workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - name: Install dependencies
        run: npm ci
      - name: Build
        run: npm run build
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy
        id: deployment
        uses: actions/deploy-pages@v4
```

> Note: After creating `package-lock.json` by running `npm install` locally, commit it so `npm ci` can run in GitHub Actions.

## Personalise before publishing

Edit `src/data/portfolio.ts`:

- Confirm your preferred job title and location.
- Add your actual LinkedIn and GitHub profile URLs.
- Confirm project descriptions and add only details you are allowed to disclose.
- Add employment dates and any additional roles you want shown.
- Add a PDF resume at `public/resume.pdf` if you want to offer one.

The contact email currently uses the address visible in the supplied portfolio video. Change it if you prefer another public contact address.

## Important accuracy notes

This starter uses the background information provided for this portfolio. It does not invent project metrics, employment dates, client names or public project links. Review every detail in `src/data/portfolio.ts` before publishing.

## Suggested repository structure

```text
tira-portfolio/
├── public/
├── src/
│   ├── components/
│   ├── data/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig*.json
└── vite.config.ts
```
