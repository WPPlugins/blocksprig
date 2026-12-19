# BlockSprig — Blocks for the Block Editor

![WordPress](https://img.shields.io/badge/WordPress-6.5%2B-21759B?logo=wordpress&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-7.4%2B-777BB4?logo=php&logoColor=white)
![React](https://img.shields.io/badge/React-Block%20Editor-61DAFB?logo=react&logoColor=black)
![License](https://img.shields.io/badge/license-GPLv2%2B-blue)
![Lint & Build](https://github.com/Kishandhruv/blocksprig/actions/workflows/lint.yml/badge.svg)

> 📘 **New here?** The [User Guide](USER_GUIDE.md) walks through installation and every feature step by step.

A WordPress plugin with **six custom Gutenberg blocks** built with React, `@wordpress/scripts` and `block.json` — the modern way WordPress expects blocks to be built.

> **Why this project?** Most agency sites still need the same handful of sections: testimonials, pricing, FAQs, CTAs, team and blog grids. Instead of a heavy page builder, these blocks are lightweight, accessible, theme-friendly and only load their CSS/JS on pages that actually use them.

<!-- Add a GIF of the editor here: assets/screenshots/demo.gif -->

## Blocks

| Block | Type | Highlights |
|---|---|---|
| **Testimonial Slider** | Static + view script | Autoplay, arrows, dots, keyboard navigation, pauses on hover/focus, respects `prefers-reduced-motion`, works without JS |
| **Pricing Table** | Static | Repeatable plans & features, featured plan with badge, accent color picker |
| **FAQ Accordion** | Static + view script | Native `<details>`/`<summary>`, optional single-open mode, **FAQPage JSON-LD schema** for Google rich results |
| **CTA Banner** | Static | Centered / split layouts (toolbar switcher), background image via Media Library, overlay opacity, gradients |
| **Team Grid** | Static | Photos from Media Library, role, bio, social links, 1–4 columns, image shape options |
| **Latest Posts Grid** | **Dynamic (PHP)** | Server-rendered via `render.php`, category / order / column filters, live preview with `ServerSideRender` |

## What this demonstrates

- **`block.json` (API v3)** metadata registration — one `register_block_type()` per block, no manual asset enqueueing.
- **React in the editor**: `RichText`, `InspectorControls`, `BlockControls`, `MediaUpload`, `PanelColorSettings`, `useSelect` with the `core` data store.
- **Block supports**: color (text, background, gradients, link), typography, spacing, alignment, border radius — so blocks inherit the theme's `theme.json` design tokens.
- **Dynamic block** rendered in PHP with a sanitized, filterable `WP_Query` (`blocksprig_latest_posts_query_args`).
- **Performance**: `style` and `viewScript` are only enqueued by WordPress when the block is rendered on the page. The FAQ uses zero JS for its core behaviour.
- **SEO**: All FAQ blocks on a page are merged into a single `FAQPage` JSON-LD object (what Google expects). Can be turned off per block or globally via the `blocksprig_print_faq_schema` filter.
- **Accessibility**: carousel ARIA roles, keyboard support, visible focus styles, reduced-motion support.
- **Code quality**: ESLint + Stylelint (WordPress configs), PHPCS with WordPress Coding Standards, all run in GitHub Actions.

## Installation

### From a release (end users)
1. Download `blocksprig.zip` from the [Releases](https://github.com/Kishandhruv/blocksprig/releases) page.
2. In WordPress go to **Plugins → Add New → Upload Plugin**, upload the zip and activate.
3. In the block editor, open the inserter and look for the **BlockSprig** category.

### From source (developers)
```bash
git clone https://github.com/Kishandhruv/blocksprig.git wp-content/plugins/blocksprig
cd wp-content/plugins/blocksprig
npm install
npm run build
```
Then activate **BlockSprig** in the WordPress admin.

### Local WordPress in one command (Docker)
```bash
npx @wordpress/env start   # http://localhost:8888  (admin / password)
```

## Development

| Command | What it does |
|---|---|
| `npm start` | Watch mode, rebuilds on change |
| `npm run build` | Production build into `/build` |
| `npm run lint` | ESLint + Stylelint |
| `npm run format` | Prettier (WordPress config) |
| `npm run plugin-zip` | Creates an installable `blocksprig.zip` |
| `composer install && composer lint` | PHPCS with WordPress Coding Standards |

## Project structure

```
blocksprig/
├── blocksprig.php      # Plugin header + bootstrap
├── includes/
│   ├── class-plugin.php         # Registers blocks + "BlockSprig" category
│   └── class-faq-schema.php     # Collects FAQ items → single FAQPage JSON-LD
├── src/
│   ├── shared/                  # Repeater helpers (add / move / remove items)
│   ├── testimonial-slider/      # block.json, edit.js, save.js, view.js, styles
│   ├── pricing-table/
│   ├── faq-accordion/
│   ├── cta-banner/
│   ├── team-grid/
│   └── latest-posts/            # Dynamic block: render.php
└── build/                       # Compiled output (git-ignored)
```

## Hooks

```php
// Disable the FAQ JSON-LD (e.g. if Yoast/Rank Math already outputs it).
add_filter( 'blocksprig_print_faq_schema', '__return_false' );

// Show only posts that have a featured image in the Latest Posts Grid.
add_filter( 'blocksprig_latest_posts_query_args', function ( $args ) {
	$args['meta_query'] = array( array( 'key' => '_thumbnail_id', 'compare' => 'EXISTS' ) );
	return $args;
} );
```

## Roadmap
- [ ] Block variations and block patterns using these blocks
- [ ] Per-block unit tests with `@wordpress/jest-preset-default`
- [ ] Interactivity API version of the slider

## License

[GPLv2 or later](LICENSE) © Kishan Dhruv — [kishandhruv.netlify.app](https://kishandhruv.netlify.app)
