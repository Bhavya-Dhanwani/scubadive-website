# Scuba Dive website

The launch site for [Scuba Dive](https://github.com/Bhavya-Dhanwani/scubadive). Next.js, TypeScript and CSS Modules. The build is plain files, so any host can serve it.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the site to out/
npm run check      # after a build: tags, structured data and every internal link
```

| To change | Open |
|---|---|
| Download links, version, site address | `src/shared/site.ts` |
| One screen of the home page | `src/features/home/ui/jsx/` (its look is next door in `css/`) |
| How a screen moves with the scroll | `src/features/home/hooks/` |
| The questions | `src/features/home/faq.ts` |
| A guide, or a new one | `src/features/guides/content/` |
| The drop, the water and the scroll pace | `src/shared/motion/` |

Settings for the site address and the GitHub button are in `.env.example`.
