<div align="center">

# KCODE. · Konstantinos Sitaras

### Personal Developer Portfolio

**From working with people to building for people.**

A personal portfolio exploring software engineering, thoughtful interfaces, and a distinctive visual identity.

[**Explore the website →**](https://kostassitaras.github.io/First_React_RobotWeb/)

[Preview](#website-preview) · [About](#about-the-project) · [Features](#the-experience) · [Getting started](#getting-started) · [Development](#development-guide) · [Contact](#connect)

<p>
  <img src="docs/badges/react.svg" alt="React 19" height="30">
  <img src="docs/badges/javascript.svg" alt="JavaScript ES modules" height="30">
  <img src="docs/badges/vite.svg" alt="Vite 7" height="30">
  <img src="docs/badges/tailwind.svg" alt="Tailwind CSS 3" height="30">
</p>
<p>
  <img src="docs/badges/router.svg" alt="React Router 7" height="30">
  <img src="docs/badges/animejs.svg" alt="Anime.js 4" height="30">
  <img src="docs/badges/pages.svg" alt="Hosted on GitHub Pages" height="30">
</p>

</div>

---

## Website preview

A look at the **published portfolio** — captured from the live website, rather than development mockups. Open the screenshots to view them at full size.

### First impressions

[![KCODE homepage with introduction, technical skills, and links to projects and contact](docs/screenshots/home.jpg)](https://kostassitaras.github.io/First_React_RobotWeb/)

<table>
  <tr>
    <th width="50%">Selected work</th>
    <th width="50%">Let's connect</th>
  </tr>
  <tr>
    <td><a href="docs/screenshots/projects.jpg"><img src="docs/screenshots/projects.jpg" alt="Projects page introducing the portfolio case studies" width="100%"></a></td>
    <td><a href="docs/screenshots/contact.jpg"><img src="docs/screenshots/contact.jpg" alt="Contact page with email, LinkedIn, and GitHub links" width="100%"></a></td>
  </tr>
</table>

**[Experience the live website →](https://kostassitaras.github.io/First_React_RobotWeb/)**

## About the project

KCODE is the personal software-engineering portfolio of **Konstantinos Sitaras**, an Applied Informatics graduate from the **University of Macedonia**, based in Thessaloniki, Greece.

The site brings together my background, technical skills, selected projects, and ways to get in touch. It is also an ongoing engineering project: a place to practise component design, interaction, accessibility, testing, and deployment through a real public-facing application.

The goal is to communicate more than a list of technologies. Each project provides context about the problem, the approach, and what the work is teaching me.

> **Development status:** The portfolio evolves incrementally. This README covers the project and its current development direction; design experiments and features on development branches may differ from the deployed website.

## The experience

### A portfolio with a personal identity

The current design direction draws on contemporary Hellenic references: charcoal backgrounds, cream typography, terracotta accents, and classical serif headings. Motion supports the storytelling, while the **KCODE loading intro** establishes the identity at the start of a visit and is designed to play once per browser tab session.

The 3D work remains an evolving study. A liquid-metal experiment is temporary; the intended direction is an original futuristic sculpture inspired by a Caryatid, with concept review before integration. It is not presented as a completed feature of the published site.

### Content with context

- **Home:** an introduction and entry points into selected work, background, and contact.
- **About:** education, personal journey, technical toolbox, and continued learning.
- **Projects:** case studies organised around challenges, implementation decisions, and lessons learned.
- **Contact:** a direct contact form and professional profile links.
- **Supporting pages:** privacy policy, terms, FAQ, and a dedicated not-found page.
- **Downloadable CV:** a PDF résumé available as a static asset.

### Interaction and accessibility

- Responsive navigation and layouts for desktop and mobile screens.
- A shared chapter-scroll controller across the main portfolio routes.
- Section links and project deep links for direct navigation.
- Keyboard-oriented navigation, a skip-to-content link, and focus handling.
- Motion that accounts for `prefers-reduced-motion`.
- Lazy-loaded secondary routes with a loading status.
- A React error boundary for render failures.

These are implementation features and design goals, rather than a claim of formal accessibility certification.

### Contact and privacy

The contact form uses **Web3Forms** without requiring a custom backend. It validates fields, prevents duplicate submissions while a request is pending, and preserves the message if sending fails. An empty access key shows an unavailable state without making a submission request.

**Google Analytics is consent-based.** Visitors can accept or decline analytics, reopen preferences from the footer, and withdraw consent. Preference changes synchronise across tabs, and the implementation handles unavailable browser storage.

## Technology stack

| Area | Technology | Role |
| --- | --- | --- |
| User interface | React 19 + JavaScript | Components, state, and page composition |
| Development and build | Vite 7 | Local server and production bundling |
| Routing | React Router 7 / `HashRouter` | Client-side navigation on static hosting |
| Styling | Tailwind CSS 3 + custom CSS | Layout, typography, theme, and responsive styling |
| Motion | Anime.js 4 + CSS | Intro, reveals, and interaction animation |
| 3D studies | Three.js | Experimental sculpture rendering |
| Icons | Lucide React | Interface iconography |
| Contact | Web3Forms | Browser-to-service form submission |
| Analytics | Google Analytics 4 | Optional, consent-controlled measurement |
| Quality checks | ESLint + Node test runner + Playwright | Static checks, logic tests, and browser regression coverage |
| Hosting | GitHub Pages + GitHub Actions | Static publishing and automated checks |

This is a **Vite application**, using the existing npm lockfile and dependency setup.

## Getting started

### Prerequisites

- **Node.js 22** to match the repository's GitHub Actions workflows.
- **npm** and **Git**.
- **Microsoft Edge** for the current Playwright browser configuration.

### Install and run

```bash
git clone https://github.com/KostasSitaras/First_React_RobotWeb.git
cd First_React_RobotWeb
npm ci
npm run dev -- --host 127.0.0.1
```

Open the URL printed by Vite. With the default configuration, the application is served at:

```text
http://127.0.0.1:5173/First_React_RobotWeb/
```

Vite may select a different port if the default is occupied. Keep the `/First_React_RobotWeb/` base path in the URL.

### Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run lint` | Run ESLint |
| `npm test` | Run the Node tests in `tests/*.test.js` |
| `npm run test:scroll` | Run desktop and mobile-sized browser regression tests |
| `npm run build` | Create the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run deploy` | Build and publish `dist/` using `gh-pages` |

The deploy command publishes externally; it is not needed for local development.

## Development guide

### Project structure

```text
First_React_RobotWeb/
├── .github/workflows/       # Deployment and branch checks
├── public/                 # Static assets, CV, favicon, robots, sitemap
├── src/
│   ├── components/
│   │   ├── Routes/         # Home, About, Projects, Contact, legal pages
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── SplashIntro.jsx
│   │   ├── AnalyticsConsent.jsx
│   │   └── SEO.jsx
│   ├── config/contact.js   # Public Web3Forms access key
│   ├── analytics.js        # Analytics loading and consent helpers
│   ├── submitContact.js    # Contact submission handling
│   ├── useChapterSnap.js   # Shared chapter scrolling
│   ├── usePageReveal.js    # Page reveal behaviour
│   ├── App.jsx             # Route composition and shared page shell
│   └── main.jsx            # React entry point and HashRouter
├── tests/
│   ├── browser/            # Playwright scroll and navigation tests
│   └── *.test.js           # Contact, analytics, and chapter logic tests
├── playwright.config.js
├── vite.config.js
└── package.json
```

### Updating the content

| Change | Starting point |
| --- | --- |
| Introduction and homepage sections | `src/components/Routes/Home.jsx` |
| Background, education, and skills | `src/components/Routes/About.jsx` |
| Project descriptions and links | `src/components/Routes/Projects.jsx` |
| Contact content and profile links | `src/components/Routes/Contact.jsx` |
| Shared navigation and footer | `src/components/Header.jsx`, `src/components/Footer.jsx` |
| Page metadata | `src/components/SEO.jsx` |
| CV download | The PDF in `public/`; update references if renaming it |
| Public hosting path | `base` in `vite.config.js` |

Keep shared scrolling behaviour in the common controller, and account for the sticky header and long sections when changing layouts.

### Configure the contact form

1. Create an access key for the receiving address through [Web3Forms](https://web3forms.com/).
2. Set `WEB3FORMS_ACCESS_KEY` in `src/config/contact.js` to your own public access key.
3. Rebuild before publishing the updated configuration.

The access key is included in the frontend by design. Do not put private service credentials in client-side source files. If you reuse this project, configure your own receiving account before enabling submissions.

Contact tests mock requests and do not send real messages. A real delivery check should be performed separately and deliberately.

### Configure analytics

The GA4 measurement ID and consent helpers live in `src/analytics.js`; the preferences interface lives in `src/components/AnalyticsConsent.jsx`.

Route pageviews are sent manually. In the GA4 web data stream, disable **Enhanced Measurement → Page views → Page changes based on browser history events** to avoid duplicate automatic pageviews.

For reuse, replace the measurement ID with your own and review the privacy text alongside any analytics changes.

## Verification

Run the standard code checks with:

```bash
npm run lint
npm test
npm run build
```

Run the browser regression suite separately:

```bash
npm run test:scroll
```

The Playwright configuration uses installed **Microsoft Edge**, with desktop (`1440 × 900`) and mobile-sized (`390 × 844`) Chromium projects. The mobile project emulates viewport and touch behaviour; it does not replace testing on a physical phone.

The suite starts Vite when needed and covers chapter navigation, section links, keyboard navigation, section URL reloads, touch gestures, detail pages, project links, form focus, reduced motion, and the homepage fallback without JavaScript. It seeds denied analytics consent and does not submit the contact form.

For visual changes, also review desktop and mobile layouts, horizontal overflow, keyboard behaviour, and runtime errors. For 3D changes, inspect visible rendering and motion in addition to the automated checks.

This section documents available checks; it is not a statement that every check passes on every branch.

## Deployment

The portfolio is hosted at:

**[kostassitaras.github.io/First_React_RobotWeb](https://kostassitaras.github.io/First_React_RobotWeb/)**

The main deployment workflow, `.github/workflows/deploy.yml`, runs on pushes to `main` and can also be started manually. It uses Node.js 22, installs dependencies with `npm ci`, runs lint and unit tests, builds the site, and publishes the output to the `gh-pages` branch.

For a fork, configure GitHub Pages to serve the published `gh-pages` branch and update the repository-specific URLs, Vite base path, SEO metadata, and sitemap. `HashRouter` keeps client-side routes within the static site's hash URL, such as `/#/about` after the project base path.

A separate workflow provides build checks for the `storytelling-redesign` branch. Browser regression tests are available locally through `npm run test:scroll`; the existing deployment workflow runs lint, Node tests, and the production build.

## Next steps

- Expand completed project case studies with screenshots and implementation detail.
- Continue developing full-stack work and document the engineering decisions.
- Refine the original Caryatid-inspired sculpture concept before website integration.
- Improve accessibility, performance, and browser regression coverage as the site evolves.
- Explore a custom domain.

## Reuse and asset attribution

This is a personal portfolio, so the biography, résumé, branding, and contact destinations should be replaced when adapting it for another person.

No project-wide software license is currently included in this repository. Third-party dependencies and assets retain their own terms. In particular, the sourced sculpture scan used in the design studies has noncommercial/share-alike terms documented under `design/blender/sources/` in the development workspace; those terms must be reviewed before reusing the asset.

## Connect

**Konstantinos Sitaras**<br>
Applied Informatics graduate · Aspiring Software Engineer · Thessaloniki, Greece

[Portfolio](https://kostassitaras.github.io/First_React_RobotWeb/) · [GitHub](https://github.com/KostasSitaras) · [LinkedIn](https://www.linkedin.com/in/konstantinos-sitaras-731407253/)

---

<div align="center">

**KCODE.**<br>
Built with curiosity. Refined through practice.

[Back to top ↑](#kcode--konstantinos-sitaras)

</div>
