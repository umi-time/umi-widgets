# Contributing to umi-widgets

Thank you for contributing to the official Web Components and interactive UI widgets for **Umi‑Time**.  
This repository contains zero-dependency, framework-independent custom elements extending `HTMLElement` for displaying, visualizing, and exploring Umi‑Time on the web.

The code is licensed under **MIT**.

---

## Getting Started

Clone the repository and install dependencies using a clean lockfile installation:

```bash
git clone https://github.com/umi-time/umi-widgets.git
cd umi-widgets
npm ci
```

Start the local development server:

```bash
npm run dev
```

Build the widget bundle:

```bash
npm run build
```

Run tests:

```bash
npm test
```

Run linter checks:

```bash
npm run lint
```

---

## Development Guidelines

- All widgets are written in TypeScript as native Custom Elements extending `HTMLElement` with Shadow DOM encapsulation (`attachShadow({ mode: "open" })`)  
- Avoid UI framework dependencies so components remain lightweight and compatible with plain HTML, React, Vue, Svelte, Angular, and Ember  
- Rely on the `umi-time` package for core UTᵘ calculations, parsing, formatting, and solar geometry rather than duplicating math in UI components  
- Maintain strict separation of concerns across the Umi‑Time layers: longitude-based dial rotation and solar context must never alter the underlying universal time value  
- Follow the [Umi‑Time Design Principles](https://umitime.com): keep interfaces calm, readable, and free of unnecessary decoration or competing animations  
- Keep HTML attributes and JavaScript properties synchronized via `observedAttributes` and `attributeChangedCallback`, and register custom element tag names in `HTMLElementTagNameMap`  
- Clean up timers and animation loops (`cancelAnimationFrame`, `clearInterval`) in `disconnectedCallback()` and cache expensive SVG/solar computations where appropriate  
- Ensure components are responsive across desktop and mobile viewports and accessible (proper ARIA attributes, contrast, and light/dark mode support)  
- Document public HTML attributes, JavaScript properties, methods, and custom events with JSDoc comments  
- Add tests for all new components and behavior  

---

## Pull Requests

Before submitting a PR:
- Ensure the project builds cleanly without errors (`npm run build`)  
- Ensure all tests pass (`npm test`)  
- Ensure code passes all style checking and linting steps (`npm run lint`)  
- Verify visual changes across desktop and mobile screen sizes, as well as light and dark themes  
- Add or update documentation as needed  
- Reference related issues  
- Keep changes small and focused  

---

## Issues

When reporting a bug, please include:
- Widget tag name and HTML attributes/properties used  
- Expected vs actual visual or behavioral output  
- Browser, version, and operating system (plus viewport size if layout-related)  
- Framework name and version (if used outside plain HTML)  
- Steps to reproduce  

---

## Publishing

Only maintainers publish new versions to npm.  
The `dist/` directory contains the compiled output; all development happens in `src/`.

---

## Licensing

All contributions to this repository are licensed under **MIT**.

---

## Thank You

Your contributions help make Umi‑Time clearer, more accessible, and easier to explore across the web.
