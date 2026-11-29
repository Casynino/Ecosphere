# Ecosphere Solutions website

Public bilingual marketing site: Next.js App Router, TypeScript, Tailwind and next-intl (English at `/`,
Swahili at `/sw`). No accounts and no database. Live at https://www.ecospheresolutionstz.com, deployed by
Vercel from the `main` branch. See `README.md` for how the site is put together.

## Credit
- The footer shows "Developed by Nino" with a small arrow (styled like the credit on ZELab), which opens
  https://www.casynino.com in a new tab (`rel="noopener noreferrer"`). Same words in both languages. The words
  and the address are in `content/site.ts` (`site.credit`).
- This project has no old portfolio page.

## Checks
`npm run typecheck`, `npm run lint`, `npm run check:i18n`, `npm run build`. There are no automated tests.
