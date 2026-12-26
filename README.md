# SR Consultancy website

Next.js 16.5 (App Router) + Tailwind CSS 4.3.3. No other packages.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages are static)
```

## Where things live
- `src/lib/site.ts`: name, phone, email, WhatsApp, menu. **The domain (`url`) is a placeholder: change it before launch.**
- `src/lib/services.ts`: the 8 services (text, deliverables, what we need, formats, FAQ)
- `src/lib/content.ts`: scroll-build steps, audiences, building types, process, FAQ, glossary, comparison, brief checklist
- `src/components/BuildJourney.tsx`: the scroll-built PEB (sizes 36 × 20 m, 7 m eave are an example frame)
- `src/components/DrawingSheet.tsx`: example drawing sheets (MTO figures are samples)
- `src/components/Interactive.tsx`: audience tabs, drawing showcase, drawing finder, quote wizard, glossary search
- `public/images/`: logo and photos
- `static-version/`: the first one-page HTML version

The quote form has no server: it opens WhatsApp or email with the details filled in.
