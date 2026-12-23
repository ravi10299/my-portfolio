# Ravi Kumar Verma | Java Full Stack Developer

An Angular 21 portfolio with standalone components, signals, SCSS and local media. The opening view uses a Varanasi sunrise and an independently animated boat built from Three.js geometry and camera projection. Pune at sunset closes the page. Both backgrounds are original generated interpretations of the cities. The portrait and résumé come from Ravi’s existing portfolio.

## Run locally

Use Node.js 24 LTS with npm. Run these commands from the repository root.

```sh
npm ci
npm start
```

Open [the development server](http://localhost:4200). To compile, run the checks and serve the production build, use the following commands.

```sh
npm run build
npm test
npx serve dist
```

The build creates the dist folder. Deploy its contents to the root of an HTTPS static host. Serve index.html from the site root. Opening it with a file URL will prevent modules from loading. When changing domains, update the canonical, Open Graph and JSON-LD URLs in src/index.html. Set permissions on your hosting service separately. Review the portrait, email and résumé before enabling public access.

## Make changes

| File or folder | Purpose |
| --- | --- |
| src/app/data.ts | Profile, social links, job history, skills, education, certifications, project records and endpoint |
| src/app/portfolio.ts and portfolio.html | Navigation, section structure, active state, theme, timeline and keyboard controls |
| src/app/ui.ts | Shared icons and social links |
| src/app/work.* and sample.* | Project grid, dialog, screenshot gallery and local examples |
| src/app/activity.* | Dated GitHub data, repository listing and activity calendar |
| src/app/contact.* | Validation and delivery states |
| src/app/river.ts and motion.ts | Moving boat and reflection, birds, water highlights, GSAP, ScrollTrigger, Lenis, tilt and pointer interactions |
| src/styles.scss | Typography, palette, breakpoints, dark theme and reduced motion |
| public/assets | Portrait, landscapes, app screenshots, logos and fonts |
| scripts | Tests, GitHub data refresh and optional delivery service |

### Replace an interactive sample with a real app

1. Save a screenshot in public/assets/work, for example reviewer.webp. Remove personal information from the capture first.
2. In src/app/data.ts find the project by its id. Set images to an array like the one below. Omit mobile unless you have a second capture for phones.
3. Enter the deployed HTTPS application URL in live, and a public project repository URL in repo when available. Leave unknown fields as empty strings. Run the build and test commands again.

```ts
images: [
  { src: 'reviewer.webp', label: 'Review results', mobile: 'reviewer-mobile.webp' }
]
```

The project grid picks a screenshot automatically. The real screen gallery supports zoom and mobile versions. With an empty images array, reviewer, link2pdf and banking show interactive examples with sample data. The résumé review uses prewritten suggestions. The PDF example exports a predefined local document. The balance example only changes local state. Read More opens project details. Go to Demo opens the ElectroMart sign-in page or the BuyNest storefront. GitHub links point to individual repositories when available. The ElectroMart screens and BuyNest and Chat screenshots come from Ravi’s project files and repositories.

Direct fragments such as #demo-electromart and #case-buynest open a specific project. Escape closes the dialog. Navigation and the theme switch remain available on phones.

### Profile and certifications

Set me.hindsolLogo to a verified local asset path if available. The current HS initials are a typographic fallback. To display professional certifications, add an object with title, issuer and url to the certifications array. Use an empty url for verified credentials without a public verification link. Empty lists remain hidden. Replace the existing résumé at `public/ravi_verma_resume_2026 (2).pdf` or update me.resume. The download uses the PDF already published in this repository.

### GitHub activity

The bundled snapshot in src/app/activity.json covers publicly indexed commits by ravi10299 and public repositories as of the date shown on the site. A GitHub profile contribution graph can also contain private activity, PRs, issues and reviews. This calendar counts indexed commits only. The 400-day LeetCode streak is a historical milestone supplied by Ravi.

```sh
npm run refresh:github
npm run build
npm test
```

Run these commands with network access before publishing an update. The refresh uses the GitHub REST repositories and commit search APIs. No access token is required. Rate limits, partial search results or an unavailable API leave the previous file in place. The page itself does not make a request to GitHub on each visit.

### Contact form

The default static site validates four fields and prepares a mailto draft with a copy option. A visitor must send the message from their email client. No server delivery is claimed in this mode.

To enable direct delivery, deploy scripts/contact.mjs as a Fetch API worker at /api/contact on the same origin. Configure RESEND_API_KEY, CONTACT_FROM (verified sender) and CONTACT_TO on the server only. Apply rate limiting at the hosting edge. Set me.contactEndpoint to '/api/contact' in src/app/data.ts and rebuild. Keep keys out of source, static files and client settings. An equivalent same-origin handler can accept a JSON object with name, email, subject and message. Return HTTP 200 with {"sent":true} only after the provider accepts the email. The form preserves the message on an error and gives a manual fallback.

## Quality checks

npm test verifies section anchors, assets and screenshot paths, links and case-study fields, the résumé format, snapshot consistency, validation, missing configuration, provider rejection, network failure and simulated provider acceptance. Tests run without sending email. When replacing screenshots or URLs, check the public destinations and review the responsive gallery in a browser.

The page uses native scrolling on coarse pointers, honours prefers-reduced-motion and pauses the river when off screen. The theme preference is stored under rv-theme. The boat is projected onto a transparent canvas, so no WebGL driver is required.

## Asset credits

Local fonts include Playfair Display, Inter and JetBrains Mono. Their license files, the Devicon license and the production dependency notices accompany the build. Brand artwork also includes Simple Icons. Logos and trademarks belong to their respective owners. The source package contains Ravi’s personal material for his portfolio.

