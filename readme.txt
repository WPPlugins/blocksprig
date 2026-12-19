=== BlockSprig ===
Contributors: kishand01
Tags: blocks, gutenberg, testimonials, pricing table, faq
Requires at least: 6.5
Tested up to: 7.2
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Six accessible Gutenberg blocks: Testimonial Slider, Pricing Table, FAQ Accordion with schema, CTA Banner, Team Grid and Latest Posts Grid.

== Description ==

BlockSprig adds a "BlockSprig" category to the block editor with:

* **Testimonial Slider** – accessible carousel with autoplay, arrows and dots.
* **Pricing Table** – plans, features, featured plan badge and accent color.
* **FAQ Accordion** – native details/summary markup with FAQPage JSON-LD schema.
* **CTA Banner** – two layouts, background image and overlay.
* **Team Grid** – photos, roles, bios and social links.
* **Latest Posts Grid** – dynamic, server-rendered posts grid with filters.

Assets are only loaded on pages that use the blocks.

== Installation ==

1. Upload the plugin zip via Plugins → Add New → Upload Plugin.
2. Activate the plugin.
3. Find the blocks under the "BlockSprig" category in the block inserter.

== Frequently Asked Questions ==

= Can I disable the FAQ schema? =

Yes. Toggle "Output FAQ schema" off in the block settings, or disable it site-wide with:
`add_filter( 'blocksprig_print_faq_schema', '__return_false' );`

= Where is the source code? =

The uncompiled JavaScript and styles are in the plugin's `src/` folder. To rebuild them, run `npm install` and then `npm run build` (uses @wordpress/scripts).

== Screenshots ==

1. Testimonial Slider illustration with a customer portrait, navigation arrows and slide indicators.
2. Pricing Table illustration with the featured plan highlighted in green.
3. FAQ Accordion illustration with three expandable questions.
4. Call-to-action banner illustration with a heading, supporting text and button.
5. Team Grid illustration with three member profiles.
6. Latest Posts Grid illustration with featured images and post summaries.

== Changelog ==

= 1.0.0 =
* Initial release.
