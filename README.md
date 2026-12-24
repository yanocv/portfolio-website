# 矢野 勇人 / Hayato Yano, portfolio

Astro, React, Tailwind CSS, shadcn/ui and Lucide. Japanese at `/`, English at `/en/`. Hosted on Netlify.

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # checks the types and both languages, then writes dist/

| To change | Edit |
| --- | --- |
| Any text | `src/i18n/ja.ts` and `src/i18n/en.ts` (same shape in both) |
| CV and skill sheet | `public/files/` (keep the file names) |
| Skill bars (start years) | the list at the top of `src/components/Skills.astro` |
| Photo, KabuCheck screenshots | `src/assets/` |
| Colours and font | `src/styles/global.css` |

## Netlify

1. Add new project, import this repository. Settings come from `netlify.toml`.
2. Forms: turn on form detection, deploy again, then add an email notification for the form `contact`.
3. Set the site name, and put the same address in `site` in `astro.config.mjs`.
