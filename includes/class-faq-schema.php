<?php
/**
 * Outputs FAQPage JSON-LD structured data for FAQ Accordion blocks.
 *
 * All FAQ blocks on a page are merged into a single FAQPage object, which is
 * what Google expects (one FAQPage per URL).
 *
 * @package BlockSprig
 */

namespace BlockSprig;

defined( 'ABSPATH' ) || exit;

/**
 * Collects FAQ items while blocks render and prints them in the footer.
 */
class FAQ_Schema {

	/**
	 * Collected question/answer pairs.
	 *
	 * @var array<int, array{question: string, answer: string}>
	 */
	private $items = array();

	/**
	 * Register hooks.
	 */
	public function init() {
		add_filter( 'render_block_kd/faq-accordion', array( $this, 'collect' ), 10, 3 );
		add_action( 'wp_footer', array( $this, 'print_schema' ), 20 );
	}

	/**
	 * Collect FAQ items from a rendered block.
	 *
	 * The WP_Block instance is used (not the parsed block) so that default
	 * attribute values are included.
	 *
	 * @param string         $content  Rendered block HTML.
	 * @param array          $parsed   Parsed block.
	 * @param \WP_Block|null $instance Block instance.
	 * @return string Unchanged block HTML.
	 */
	public function collect( $content, $parsed, $instance = null ) {
		if ( is_admin() || ! $instance instanceof \WP_Block ) {
			return $content;
		}

		$attributes = $instance->attributes;
		if ( empty( $attributes['enableSchema'] ) || empty( $attributes['items'] ) || ! is_array( $attributes['items'] ) ) {
			return $content;
		}

		// Google allows a few inline tags in FAQ answers.
		$allowed_tags = array(
			'a'      => array( 'href' => true ),
			'strong' => array(),
			'em'     => array(),
			'br'     => array(),
		);

		foreach ( $attributes['items'] as $item ) {
			$question = isset( $item['question'] ) ? trim( wp_strip_all_tags( $item['question'] ) ) : '';
			$answer   = isset( $item['answer'] ) ? trim( wp_kses( $item['answer'], $allowed_tags ) ) : '';

			if ( '' !== $question && '' !== $answer ) {
				$this->items[] = array(
					'question' => $question,
					'answer'   => $answer,
				);
			}
		}

		return $content;
	}

	/**
	 * Print the combined FAQPage JSON-LD.
	 */
	public function print_schema() {
		if ( empty( $this->items ) ) {
			return;
		}

		/**
		 * Filter whether the FAQ schema should be printed.
		 *
		 * Useful when an SEO plugin already outputs FAQ markup.
		 *
		 * @param bool  $print Whether to print the schema.
		 * @param array $items Collected FAQ items.
		 */
		if ( ! apply_filters( 'blocksprig_print_faq_schema', true, $this->items ) ) {
			return;
		}

		$schema = array(
			'@context'   => 'https://schema.org',
			'@type'      => 'FAQPage',
			'mainEntity' => array_map(
				static function ( $item ) {
					return array(
						'@type'          => 'Question',
						'name'           => $item['question'],
						'acceptedAnswer' => array(
							'@type' => 'Answer',
							'text'  => $item['answer'],
						),
					);
				},
				$this->items
			),
		);

		printf(
			"<script type=\"application/ld+json\">%s</script>\n",
			wp_json_encode( $schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG )
		);
	}
}
