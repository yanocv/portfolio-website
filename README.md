# 矢野 勇人 / Hayato Yano, portfolio

Astro, React, Tailwind CSS, shadcn/ui and Lucide. Japanese at `/`, English at `/en/`. Hosted on GitHub Pages.

    npm install
    npm run dev      # http://localhost:4321/portfolio-website/
    npm run build    # checks the types and both languages, then writes dist/

| To change | Edit |
| --- | --- |
| Any text | `src/i18n/ja.ts` and `src/i18n/en.ts` (same shape in both) |
| CV and skill sheet | `public/files/` (keep the file names) |
| Skill bars (start years) | the list at the top of `src/components/Skills.astro` |
| Photo, KabuCheck screenshots | `src/assets/` |
| Colours and font | `src/styles/global.css` |

## Publishing

Pushing to `master` builds the site and publishes it to https://yanocv.github.io/portfolio-website/
(`.github/workflows/deploy.yml`). The contact form sends to an AWS API Gateway address, set in
`src/components/ContactForm.tsx`.
