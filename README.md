# Orbit

Orbit is a dark-first Astro starter for a software product. It includes a working project board, annual and monthly pricing, a filterable integration directory, product pages, FAQs, a blog, release notes and a combined RSS feed.

The example company and its testimonials are fictional. This is a static marketing site. The interactive workspace runs in the browser and resets on reload. The integration cards describe example product connections. Account creation, payments, sign-in, data storage and third-party APIs are outside this starter. Contact links open an email app.

## Start a site

Create your own GitHub copy with **Use this template** if available or fork the repository. Open your copy in [CosmoPress](https://cosmopress.org/) or clone it locally. Use Node.js 24 from the directory containing this README.

```sh
npm ci
npm run dev
```

Before publishing, replace the site URL, email, sample copy, product claims and testimonials. Set the header action and each plan’s destination to your own signup, checkout or sales page. The sample plans lead to Contact. Use root-relative paths or complete HTTPS addresses.

## Editing with CosmoPress

| Editor area | What changes | Source |
| --- | --- | --- |
| Appearance | Identity, language, contact, theme, accent, actions, showcase, notices, billing and reading options | [Settings](src/site.config.ts) |
| Header & footer | Navigation, Resources submenu and both footer columns | [Links](src/navigation.ts) |
| Pages | Headlines, descriptions, buttons, section anchors, About artwork and principle cards | [Pages](src/pages) |
| Lists → Tasks | Sample project, teammates and board columns | [Tasks](src/data/tasks.json) |
| Lists → Metrics | Dashboard numbers and goals | [Metrics](src/data/metrics.json) |
| Lists → Code lines | Code preview content | [Code lines](src/data/code-lines.json) |
| Lists → Plans | Plan cards, prices, highlighting, buttons and comparison table | [Plans](src/data/plans.json) |
| Lists → Features | Feature grid, illustration selection and homepage picks | [Features](src/data/features.json) |
| Lists → Integrations | Tool names, filters, descriptions and homepage picks | [Integrations](src/data/integrations.json) |
| Lists → FAQs | Expandable answers on Home and FAQ | [FAQs](src/data/faqs.json) |
| Lists → Testimonials | Customer quotes and attribution | [Testimonials](src/data/testimonials.json) |
| Posts → Blog | Guides, categories, bylines, covers, tags and featured stories | [Blog](src/content/blog) |
| Posts → Changelog | Version labels, release types, dates, tags and optional images | [Changelog](src/content/changelog) |

Keep at least one example per list so the editor has a model for new entries. The site uses literal settings, local Markdown collections and ordinary Astro layouts as described in the [CosmoPress theme guide](https://docs.cosmopress.org/guides/theme-development-tips/).

### Product showcase

Open **Appearance → Showcase** and type one of the lowercase values below in `mode`. Home and Features share the same showcase. You can switch modes without losing the other settings or list entries.

| Mode | What appears | Where to edit it |
| --- | --- | --- |
| `board` (default) | Interactive project with board and list views | **Lists → Tasks** |
| `screenshot` | One responsive image | Set `image` and `imageAlt` in Showcase |
| `video` | A video player with controls and no autoplay | Set `video` to a direct MP4 or WebM file. The shared `image` is its poster. Clearing the video path shows the screenshot instead. |
| `dashboard` | Metric cards with optional progress bars | **Lists → Metrics** |
| `code` | A scrollable plain-text code sample | Set `codeTitle` to a filename or leave it empty. Edit **Lists → Code lines** in display order. |
| `hidden` | No showcase on either page | Use this for a text-first landing page |

- **Heading and description** — Change `heading` to your product or project name. Use `description` for optional supporting text. Both fields apply to every visible mode.
- **Visibility** — Turn off **Home → Show preview** to keep the showcase only on Features. Turn off `showBackground` to remove the homepage stars, orbits and glow independently. An unknown mode hides the showcase.
- **Media** — Use a public path such as `/images/product.webp` for a file in `public/images/`, or paste a full HTTPS URL. Use a direct file URL for video, since a YouTube or Vimeo page won’t play in the native player. Write a description of the screenshot in `imageAlt`. The bundled [screenshot](public/images/board.webp) and [silent tour](public/videos/tour.webm) are fixed examples and stay the same when you edit Tasks.
- **Tasks** — Set `title`, `team`, `owner` and `status` per task. The default columns are `To do`, `In progress` and `Done`. A new status adds a column. Filtering by owner keeps the whole project’s progress visible. Checking a task moves it to Done. Reset or reload restores the original list.
- **Metrics** — Enter a `label`, numeric `value`, numeric `goal` and a short `change` such as “+8 this month”. A goal of zero hides the bar. These are manually maintained figures.
- **Code lines** — Each row’s `text` is one line. Leave the text empty for a blank line. The example is displayed literally and never executed. Use public examples only.

### Feature grid

Open **Lists → Features** to add, reorder or edit cards. Each card has a `title` and `description`. Turn on `featured` to include it on Home. Features shows every card in list order. Edit the surrounding section headings and links separately in **Pages → Home** and **Pages → Features**.

| `visual` value | Card content |
| --- | --- |
| `board` | Miniature three-column board |
| `progress` | Decorative trend line |
| `comments` | Chat bubbles. Set `sample` to messages separated by a vertical bar, e.g. <code>Ready?&#124;Looks good!</code> |
| `checklist` | Set `sample` to steps separated by a vertical bar. All except the last step appear checked. |
| `image` | Replace `image` with your screenshot and update `imageAlt`. Use the same path format as the showcase. |
| `icon` | Set `icon` to `layers`, `chart`, `chat`, `check`, `bolt` or `code`. Unknown icons use `layers`. |
| `none` | Text only |

For example, to promote an API, set the showcase to `code`, change its heading and edit Code lines. Then give one feature the `code` icon and set a second card’s visual to `image` to show your API console.

### Product controls

- **Plans** — Enter numeric prices. Monthly is the cost for one month and annual is the full yearly amount per person. The currency prefix is shared. Change the default period or hide the comparison in Appearance. Highlight is independent for each plan.
- **Integrations** — Filters follow the categories in the list. Keep spelling consistent. Mark an integration featured for Home.
- **Home** — Toggle the showcase, testimonials and integrations. Set questions to zero to hide the FAQ section. The optional site-wide product notice is disabled by default. The homepage release link is separate and editable on Home.

### Typography and appearance

Space Grotesk is used for display type and Manrope for reading and navigation. Both variable fonts are bundled through Fontsource and served locally. The [font licences](public/fonts/) accompany deployed files.

Set theme to `dark`, `light` or `auto`. Readers can switch modes and the browser remembers their choice while the switch is enabled. Accent options are `violet`, `azure`, `rose` and `mint`. Change the design tokens in [global.css](src/styles/global.css) for a custom palette.

### Publishing

A title and publication date are required in both collections. Include alt text with each cover. Use plain Markdown for visual editing. The newest featured blog post leads the index. Changelog versions are text, so quote version numbers when editing YAML directly.

Drafts stay out of routes, indexes, RSS and the sitemap. Use CosmoPress scheduling for timed publication. A future date alone does not hide a post. Both collections have comment-ready detail routes. Comments are disabled by default. Change reading time and tag visibility in Appearance.

New pages can use [BaseLayout](src/layouts/BaseLayout.astro). The combined feed is at `/rss.xml`. The configured site URL controls canonical links, social previews, feed links and the sitemap.

## Deploy

```sh
npm run build
npm run preview
```

Publish `dist/` on a static host. Use the Astro preset on Vercel. For Cloudflare Workers, set the name in [wrangler.jsonc](wrangler.jsonc) to match your Worker. Include the lockfile and dotfiles when sharing the repository. No API keys are needed.

## License

[MIT](LICENSE) for the theme. The fonts use the SIL Open Font License.
