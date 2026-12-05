# Andrew Meryo — Portfolio (flory406)

Bilingual (EN / UA) portfolio with light / dark themes.

**Stack:** Vite · React 19 · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui · Framer Motion · Lucide.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview
```

- Content lives in `src/data/*` (projects, certificates, stack, contacts) and `src/i18n/dictionary.ts` (UI copy).
- Certificates (PDF + JPG previews) are in `public/certificates/`, CV in `public/cv/`, project screenshots in `public/projects/`.
- Theme and language are stored in `localStorage` (`theme`, `lang`).
