# Jaymens Portfolio

A responsive personal portfolio built with React, TypeScript, and Vite. It presents a profile, project cards, skills, and contact links with a colorful liquid-glass visual style.

## Features

- Responsive hero, about, projects, skills, and contact sections
- Glass-style panels with animated color accents and decorative animal, programming, and security figures
- Project cards with 3D hover and keyboard-focus effects
- Official brand SVGs for supported skills and social links
- Reduced-motion support

## Requirements

- Node.js
- npm

## Getting Started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Vite prints a local URL in the terminal. Open it in a browser to view the site.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |

Run `npm run build` before `npm run preview`.

## Project Structure

```text
public/                 Portfolio portrait and project images
src/
  Components/           Page sections, project cards, and background art
  App.tsx               Page composition
  data.ts               Profile, projects, skills, and section content
  index.css             Global styles, layout, and visual effects
  types.ts              Shared TypeScript types
```

## Updating Portfolio Content

- Edit `src/data.ts` to update the profile, biography, facts, project descriptions, links, and skill lists.
- Put replacement images in `public/` and update their paths in `src/data.ts` (for example, `/portrait.jpeg`).
- Edit `src/index.css` to adjust the theme, layout, glass effects, and responsive styles.
- Update `src/Components/BackgroundArt.tsx` to change the decorative background figures.

Project links and social profile URLs are configured in `src/data.ts`.