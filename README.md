# Umi‑Time Web Components

[![npm version](https://img.shields.io/npm/v/@umi-time/widgets.svg)](https://npmjs.com/package/@umi-time/widgets)
[![JSR](https://jsr.io/badges/@umi-time/widgets)](https://jsr.io/@umi-time/widgets)
[![JSR Score](https://jsr.io/badges/@umi-time/widgets/score)](https://jsr.io/@umi-time/widgets)

`umi-widgets` is the official collection of framework-independent Web Components for **Umi‑Time**, a UTC-based representation standard that presents universal time in a locally meaningful way.

Built on top of [`umi-time`](https://github.com/umi-time/umi-time-js), it provides reusable custom elements for displaying, exploring, and teaching Umi‑Time across plain HTML and modern frameworks including React, Vue, Svelte, Ember, and Angular.

It provides:

- Live analog dials with longitude rotation and solar rings (`<umi-clock>`)
- Canonical and human-friendly digital readouts (`<umi-timestamp>`, `<umi-readout>`)
- Cartographic and multi-location coordination tools (`<umi-world-map>`, `<umi-timeline>`, `<umi-timezones>`)
- Interactive educational tools for exploring solar geometry and longitude (`<umi-time-explorer>`)
- Full TypeScript definitions and modular imports

## Installation

Install from **npm**:

```bash
npm install @umi-time/widgets
```

Or install from **JSR** (Deno, Node.js, Bun, Cloudflare Workers):

```bash
npx jsr add @umi-time/widgets
```

*(Note: `umi-time` is included as a dependency and does not need to be installed separately unless used directly.)*

## Usage

### TypeScript Support

To avoid mutating global types automatically, `@umi-time/widgets` exports an opt-in `UmiElementTagNameMap` interface rather than augmenting `HTMLElementTagNameMap` directly.

Without global augmentation, DOM queries return a generic `Element | null` unless you pass a type parameter (`document.querySelector<UmiClock>("umi-clock")`). To enable automatic tag-name inference across your project, add this to a declaration file (e.g., `src/global.d.ts`):

```ts
import type { UmiElementTagNameMap } from "@umi-time/widgets";

declare global {
  interface HTMLElementTagNameMap extends UmiElementTagNameMap {}
}

// Now automatically typed as UmiClock | null:
const clock = document.querySelector("umi-clock");
```


### Register All Widgets

Import the package root to register all custom elements globally:

```ts
import "@umi-time/widgets";
```

```html
<umi-clock
  latitude="35.1387"
  longitude="-120.6435"
  size="400px">
</umi-clock>
```

### Modular Imports

To reduce bundle size, import only the specific elements you need:

```ts
import "@umi-time/widgets/elements/umi-clock";
import "@umi-time/widgets/elements/umi-world-map";
import "@umi-time/widgets/elements/umi-time-explorer";
```

## What is Umi‑Time?

Umi‑Time is a UTC‑based representation standard that expresses the 24‑hour UTC day as a continuous **360‑umi** cycle:

- **360 umi (ᵘ)** per UTC day (aligned with Earth's 360° daily rotation)
- **1 umi = 4 minutes** (240 SI seconds)
- **Universal value, local interpretation:** Everyone on Earth shares the exact same umi value at any given instant, while longitude rotates the display to show local morning, noon, and night
- **Optional solar context:** Astronomical calculations layer sunrise, sunset, and twilight bands directly onto the dial without altering the underlying universal time

Learn more in the [Umi‑Time Manifesto](https://umitime.com/manifesto/) and [Technical Specification](https://umitime.com/spec/).

## Available Components

![Widget Gallery](docs/images/readme-hero-collage.png)

| Element | Purpose |
| :--- | :--- |
| `<umi-clock>` | Live analog dial (with longitude rotation and solar ring) and digital Umi‑Time clock |
| `<umi-readout>` | Human-friendly formatted Umi‑Time output with optional day-phase (`Φ`) context |
| `<umi-timestamp>` | Canonical ISO-style Umi‑Time representation (e.g., `2026-08-24U235:038`) |
| `<umi-world-map>` | Cartographic view showing universal Umi‑Time alongside the day/night terminator |
| `<umi-timeline>` | Multi-location comparison for distributed teams across longitudes |
| `<umi-time-explorer>` | Interactive educational explorer for date, season, longitude, and solar geometry |
| `<umi-timezones>` | Side-by-side comparison of Umi‑Time, UTC, and regional civil time |

## Featured Widgets

### `<umi-clock>`

Displays the reference analog Umi‑Time dial. The dial rotates by the observer's longitude so Umi‑Time midnight sits at the bottom and Umi‑Time noon at the top, surrounded by a fixed solar ring showing sunrise, sunset, and twilight phases.

![Umi-Clock](docs/images/readme-clock.png)

```html
<umi-clock
  latitude="35.1387"
  longitude="-120.6435">
</umi-clock>
```

### `<umi-world-map>`

Visualizes the shared universal Umi‑Time value across the globe alongside geographic day/night boundaries.

![Umi-World-Map](docs/images/readme-world-map.png)

```html
<umi-world-map></umi-world-map>
```

### `<umi-timeline>`

Aligns multiple longitudes side by side so distributed teams can identify overlapping daylight without time-zone arithmetic.

![Umi-Timeline](docs/images/readme-timeline.png)

```html
<umi-timeline></umi-timeline>
```

### `<umi-time-explorer>`

An interactive educational tool for exploring how date, season, latitude, and longitude affect physical solar noon, twilight bands, and local day orientation.

![Umi-Time-Explorer](docs/images/readme-explorer.png)

```html
<umi-time-explorer></umi-time-explorer>
```

## Framework Integration

Because all widgets are built as standard Custom Elements, they work in any HTML environment or frontend framework:

### React

```tsx
import "@umi-time/widgets";

export default function App() {
  return <umi-clock latitude="35.1387" longitude="-120.6435" />;
}
```

### Vue

```vue
<template>
  <umi-clock latitude="35.1387" longitude="-120.6435" />
</template>

<script setup>
import "@umi-time/widgets";
</script>
```

### Svelte

```svelte
<script>
  import "@umi-time/widgets";
</script>

<umi-clock latitude="35.1387" longitude="-120.6435" />
```

### Angular

```ts
import "@umi-time/widgets";
```

```html
<umi-clock latitude="35.1387" longitude="-120.6435"></umi-clock>
```

### Ember

```js
// app.js
import "@umi-time/widgets";
```

```hbs
<umi-clock @latitude="35.1387" @longitude="-120.6435" />
```

## Building & Testing

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Build the distribution bundle:

```bash
npm run build
```

Run the test suite:

```bash
npm test
```

## Local Demos

The repository includes three HTML demo pages under `demo/`:

- `demo/clock.html` — demonstrates `<umi-clock>` and related components
- `demo/world-map.html` — demonstrates `<umi-world-map>` and related components
- `demo/gallery.html` — provides a gallery of all available components

To view the demos locally:

```bash
npm run build
npx serve .
```

Then open your browser at:

- `http://localhost:3000/demo/clock`
- `http://localhost:3000/demo/world-map`
- `http://localhost:3000/demo/gallery`

## Documentation

Full component references, attribute/property tables, custom events, and live interactive demos are available at [umitime.com](https://umitime.com/).

## Contributing

Contributions are welcome. Please see [CONTRIBUTING.md](CONTRIBUTING.md) for repository guidelines.

Areas of interest include:

- Accessibility (ARIA labels and keyboard navigation for visual dials)
- Additional cartographic and solar-context visualizations
- Framework integration examples
- Documentation and demo improvements

## License

MIT License  
© 2026 Daniel Brannon and Umi-Time Contributors

Third-party map and timezone assets are governed by their respective licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for details.
