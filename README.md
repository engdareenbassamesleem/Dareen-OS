# Dareen OS

An interactive portfolio for **Dareen Esleem**, an AI automation engineer and mathematics master’s student. The site pairs engineering case studies with a browser-based 3D studio.

[Visit the portfolio](https://engdareenbassamesleem.github.io/Dareen-OS/) · [Explore the projects](https://engdareenbassamesleem.github.io/Dareen-OS/#work) · [Build and browser checks](https://github.com/engdareenbassamesleem/Dareen-OS/actions/workflows/pages.yml)

## Selected work

| Project | Question |
| --- | --- |
| [FlowMedic AI](https://github.com/engdareenbassamesleem/flowmedic-ai) | How should a monitor handle a failure it has already recorded? |
| [RAGSource](https://github.com/engdareenbassamesleem/ragsource) | How can readers check a generated answer against the original PDF? |
| [Dentivo AI](https://github.com/engdareenbassamesleem/dentivo-ai) | How can a clinic collect a request before staff confirm an appointment? |
| [SourceDesk](https://github.com/engdareenbassamesleem/AI-Chatbot-WebApp) | When can lexical search answer an FAQ without a model call? |

The Lead Engine case study illustrates a six-step lead qualification workflow. Its diagram is a design walkthrough. The four linked projects have public source code.

## Run locally

```sh
npm ci
npm run dev
```

Open the address printed by Vite with the `/Dareen-OS/` base path.

## Inspect the implementation

- [Project content](src/content/site.ts) holds the case studies, categories and contact links. [App.tsx](src/App.tsx) renders the filter controls and native project dialogs.
- [StudioScene](src/components/StudioScene.tsx) renders procedural sculptures using Three.js and React Three Fiber. Try switching materials, dragging the object and pausing motion. [SceneFallback](src/components/SceneFallback.tsx) supplies a static alternative.
- [CodeIntro](src/components/CodeIntro.tsx) animates the introduction. Visitors can pause or replay it. Reduced motion displays the complete text.
- [DesignLab](src/components/DesignLab.tsx) contains the experimental studies. The [project illustrations](src/components/ProjectArt.tsx) are diagrams drawn for the portfolio.

## Verify changes

```sh
npm run lint
npm run build
npx playwright install chromium
node .github/scripts/browser-check.mjs
```

The [browser checks](.github/scripts/browser-check.mjs) start a local preview, exercise project filters and links, and check mobile layouts, motion controls, clipboard interaction and WebGL fallback. Screenshots go to `playwright-artifacts/`.

The [Pages workflow](.github/workflows/pages.yml) runs the build and checks before deployment from `feat/dareen-os-hero`. It uploads browser previews for review.
