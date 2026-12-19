# Editorial Rebuild — Baba Clothing

## Branch
`feat/baba-editorial-rebuild`

## Source of truth
The repository image `inspi for BABA.jpg` is the layout reference. It is a visual reference only: do not copy the AERIS name, logo, text, promotions, or business claims.

## Visual structure to reproduce for Baba
1. Slim black announcement strip using brand copy only (no unverified shipping or promotional promises).
2. White navigation: Baba wordmark left, primary navigation centred, search and bag right.
3. Wide fashion campaign hero with a short left-aligned headline and one clear shop action.
4. Four-column editorial/value strip with non-commercial brand statements, not fabricated trust claims.
5. Centred new-arrivals heading and six product cards across desktop.
6. Two wide campaign panels with concise editorial copy.
7. Centred collections heading and four image tiles.
8. Dark footer with brand statement, navigation, verified Instagram link, and concept disclaimer.

## Art direction
- Black, white and soft warm-neutral surfaces; no blue accents.
- Large, clear typography; balanced line lengths; strong editorial hierarchy.
- Generous but controlled spacing; consistent image ratios and intentional crops.
- Use the existing licensed local demo photography in colour where it supports the composition. Do not use AERIS assets or unlicensed social photos.
- Product data remains visibly illustrative until the owner supplies the actual catalogue.
- No fake shipping, payment, returns, reviews, discounts, stock status, newsletter signup, or other commercial claims.

## Responsive behaviour
- Desktop: wide hero, centred navigation, six-column product row, two-up campaign panels, four-up collection tiles.
- Tablet: navigation remains usable, product grid reduces to three columns, collection tiles to two.
- Mobile: compact accessible menu, hero crop and copy remain legible, two-column product grid, stacked campaign panels, two-column collection tiles.

## Acceptance checks
- Build, lint, and typecheck pass.
- All primary links and bag interactions remain functional.
- No broken image paths, horizontal overflow, or console errors.
- Keyboard focus, accessible labels, meaningful image alt text, and reduced-motion behaviour are preserved.
- Preview is reviewed against the reference before production deployment or backend work.
