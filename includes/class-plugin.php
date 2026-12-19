<?php
/**
 * Main plugin class: registers the block category and all blocks.
 *
 * @package BlockSprig
 */

namespace BlockSprig;

defined( 'ABSPATH' ) || exit;

/**
 * Plugin bootstrap.
 */
final class Plugin {

	/**
	 * Singleton instance.
	 *
	 * @var Plugin|null
	 */
	private static $instance = null;

	/**
	 * Block folder names inside /build.
	 *
	 * @var string[]
	 */
	const BLOCKS = array(
		'testimonial-slider',
		'pricing-table',
		'faq-accordion',
		'cta-banner',
		'team-grid',
		'latest-posts',
	);

	/**
	 * Get the singleton instance.
	 *
	 * @return Plugin
	 */
	public static function instance() {
		if ( null === self::$instance ) {
			self::$instance = new self();
		}
		return self::$instance;
	}

	/**
	 * Hook everything up.
	 */
	private function __construct() {
		add_action( 'init', array( $this, 'register_blocks' ) );
		add_filter( 'block_categories_all', array( $this, 'register_category' ), 10, 1 );
		add_action( 'admin_notices', array( $this, 'missing_build_notice' ) );

		( new FAQ_Schema() )->init();
	}

	/**
	 * Register every block from its compiled block.json.
	 *
	 * Frontend assets (style + viewScript) declared in block.json are only
	 * enqueued by WordPress when the block is actually rendered on the page.
	 */
	public function register_blocks() {
		foreach ( self::BLOCKS as $block ) {
			$path = BLOCKSPRIG_DIR . 'build/' . $block;
			if ( file_exists( $path . '/block.json' ) ) {
				register_block_type( $path );
			}
		}
	}

	/**
	 * Add a dedicated "BlockSprig" category to the inserter.
	 *
	 * @param array $categories Existing categories.
	 * @return array
	 */
	public function register_category( $categories ) {
		array_unshift(
			$categories,
			array(
				'slug'  => 'blocksprig',
				'title' => __( 'BlockSprig', 'blocksprig' ),
				'icon'  => null,
			)
		);
		return $categories;
	}

	/**
	 * Warn developers who cloned the repo without running the build.
	 */
	public function missing_build_notice() {
		if ( file_exists( BLOCKSPRIG_DIR . 'build' ) || ! current_user_can( 'activate_plugins' ) ) {
			return;
		}
		printf(
			'<div class="notice notice-error"><p>%s</p></div>',
			esc_html__( 'BlockSprig: build files are missing. Run "npm install && npm run build" in the plugin folder.', 'blocksprig' )
		);
	}
}
