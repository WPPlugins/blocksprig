<?php
/**
 * Plugin Name:       BlockSprig
 * Plugin URI:        https://github.com/Kishandhruv/blocksprig
 * Description:       A collection of custom Gutenberg blocks: Testimonial Slider, Pricing Table, FAQ Accordion (with FAQ schema), CTA Banner, Team Grid and a dynamic Latest Posts block.
 * Version:           1.0.0
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author:            Kishan Dhruv
 * Author URI:        https://kishandhruv.netlify.app
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       blocksprig
 *
 * @package BlockSprig
 */

defined( 'ABSPATH' ) || exit;

define( 'BLOCKSPRIG_VERSION', '1.0.0' );
define( 'BLOCKSPRIG_FILE', __FILE__ );
define( 'BLOCKSPRIG_DIR', plugin_dir_path( __FILE__ ) );
define( 'BLOCKSPRIG_URL', plugin_dir_url( __FILE__ ) );

require_once BLOCKSPRIG_DIR . 'includes/class-plugin.php';
require_once BLOCKSPRIG_DIR . 'includes/class-faq-schema.php';

BlockSprig\Plugin::instance();
