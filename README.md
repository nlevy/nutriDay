# NutriDay

A Hebrew-first daily nutrition tracker. Log what you ate, your water, sun exposure and sleep, and see how you measure up against age- and weight-adjusted targets — all in one screen, no account required.

## Features

- **Profile-driven targets** — calorie target via Mifflin-St Jeor + activity factor; macros + 9 micronutrients (calcium, iron, vitamins A/C/D/B12, fiber, sodium/sugar caps) by age & gender.
- **Four meal slots** — breakfast, lunch, snack, dinner. Add foods via search or drag from the frequent-foods list.
- **Frequent foods library** — checkbox-pick several at once and add them to a chosen meal in one click.
- **Drag & drop** — drag any frequent food onto a meal card to add it.
- **Daily summary** — color-coded progress bars (red / yellow / green / orange) with hover tooltips that break each nutrient down by source food.
- **Sun exposure → vitamin D** — logged minutes contribute to the vitamin D total (rough ~1 µg/min, capped at 25 µg/day).
- **Water tracker** — quick-add buttons (cup / bottle), target = `30 ml × weight kg`.
- **Sleep tracker** — recommended range adjusts to your age (National Sleep Foundation guidelines).
- **Hebrew RTL** + **light/dark mode** with system default.
- **Local-only persistence** — everything lives in `localStorage`. No backend, no account.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS 3 (`darkMode: 'class'`)
- No state library, no backend

## Quick start

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
```

## Project layout

```
src/
├── App.tsx                 # main layout + state wiring
├── components/             # ProfileForm, MealCard, FoodPicker, NutritionSummary, …
├── data/
│   ├── foods.ts            # food database (per-100g nutrition)
│   └── typicalDay.ts       # default frequent-foods list + sample day
├── hooks/                  # useLocalStorage, useTheme
├── lib/nutrition.ts        # RDI, BMR, breakdown, sun/water/sleep helpers
└── types/index.ts
```

## Deployment

Netlify is wired via `netlify.toml` (build = `npm run build`, publish = `dist/`). Connect the repo on Netlify; pushes to `main` auto-deploy.

## Data sources (caveat)

Per-food nutrition values and RDI targets are approximations sourced from typical USDA FoodData Central / NIH DRI tables, written by hand. Macros are usually within a few %; micronutrients are rougher. Sleep ranges are from the National Sleep Foundation 2015 recommendations. Treat the numbers as educational, not medical.

## License

MIT
