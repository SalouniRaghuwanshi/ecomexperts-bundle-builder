# Bundle Builder

React + Vite prototype of the multi-step security-system builder with a live review panel.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## Structure
- `src/data/catalog.json`: steps, products, variants, seed state (everything renders from this)
- `src/hooks/useBundle.js`: single source of truth; quantities keyed by `productId:variantId`
- `src/components/`: StepAccordion, ProductCard, VariantSelector, QuantityStepper, ReviewPanel, Price

## Responsive layouts
- **Desktop (>=1100px):** builder (2-col horizontal cards) + sticky review column.
- **Tablet (600-1099px):** single column, 5 cards per row, review panel in two columns.
- **Phone (<600px):** "Let's get started!", steps start collapsed showing their counts, review stacked.

## Decisions
- Each variant has its own quantity; the card stepper edits the *active* variant. The review panel lists every line with qty > 0.
- Card and review steppers write to the same state, so they stay in sync.
- "Save my system for later" writes to `localStorage`; state also autosaves, and is restored on load.
- Product images are placehold.co placeholders; swap in Figma exports.

## Not finished / tradeoffs
- Pixel-level Figma match (fonts, exact spacing, icons) needs the Figma file open; tokens live in `:root` in `styles.css`.
- Checkout is a placeholder message. No backend.
# ecomexperts-bundle-builder
React Bundle Builder Assignment
