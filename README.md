# CAHRI web

React 18 + TypeScript + Vite. Run `npm install`, then `npm run dev`. `npm run build` type-checks and builds.

## Structure

```
src/
  main.tsx, App.tsx          Entry and page composition
  types.ts                   Shared types
  data/content.ts            All copy, links and step data (edit content here)
  styles/                    tokens.css (colours, theme), base.css, animations.css
  hooks/                     useTheme, useReducedMotion, useInView, useCountUp, useScrollFocus
  utils/                     cx, cssVars
  components/
    ui/                      Button, Reveal, ThemeToggle (reusable, no page content)
    layout/                  Header, Footer
  features/                  One folder per page section, each with its own CSS
    hero/  petri-dish/  intro/  work/  research/  partner/
```

- `petri-dish/bacteria.ts` is the canvas simulation (plain TypeScript, no React); `PetriDish.tsx` wires it to pointer events and the animation loop.
- Colours and light/dark values live in `styles/tokens.css`. The theme follows the system until the visitor uses the toggle.
- Edit the homepage text, links and research tracker (including each step's summary, detail and status) in `src/data/content.ts`.
- Edit standalone page copy in `src/data/pages.ts`. Each route has an HTML entry point listed in `vite.config.ts` so the production build emits its own directory index.
- The contact page uses email links; no enquiry form backend is configured. Confirm the institution's privacy practices before approving a comprehensive privacy notice. Add social links, public office address, publications and opportunity details only when verified.
