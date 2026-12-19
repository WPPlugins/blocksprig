<?php
/**
 * Server-side render for blocksprig/latest-posts.
 *
 * Available variables:
 *
 * @var array    $attributes Block attributes (defaults applied).
 * @var string   $content    Inner content (unused).
 * @var WP_Block $block      Block instance.
 *
 * @package BlockSprig
 */

defined( 'ABSPATH' ) || exit;

$blocksprig_allowed_orderby = array( 'date', 'title', 'comment_count', 'rand' );

$blocksprig_query_args = array(
	'post_type'           => 'post',
	'post_status'         => 'publish',
	'posts_per_page'      => max( 1, min( 24, absint( $attributes['postsToShow'] ) ) ),
	'orderby'             => in_array( $attributes['orderBy'], $blocksprig_allowed_orderby, true ) ? $attributes['orderBy'] : 'date',
	'order'               => 'asc' === $attributes['order'] ? 'ASC' : 'DESC',
	'ignore_sticky_posts' => true,
	'no_found_rows'       => true, // No pagination needed: skip SQL_CALC_FOUND_ROWS.
);

if ( ! empty( $attributes['category'] ) ) {
	$blocksprig_query_args['cat'] = absint( $attributes['category'] );
}

if ( ! empty( $attributes['excludeCurrent'] ) && is_singular() ) {
	$blocksprig_query_args['post__not_in'] = array( get_queried_object_id() );
}

/**
 * Filter the WP_Query arguments used by the Latest Posts Grid block.
 *
 * @param array $blocksprig_query_args Query arguments.
 * @param array $attributes    Block attributes.
 */
$blocksprig_query_args = apply_filters( 'blocksprig_latest_posts_query_args', $blocksprig_query_args, $attributes );
$blocksprig_query      = new WP_Query( $blocksprig_query_args );

$blocksprig_wrapper = get_block_wrapper_attributes(
	array(
		'class' => 'blocksprig-posts',
		'style' => '--blocksprig-columns:' . max( 1, min( 4, absint( $attributes['columns'] ) ) ) . ';',
	)
);

if ( ! $blocksprig_query->have_posts() ) {
	printf(
		'<div %1$s><p class="blocksprig-posts__empty">%2$s</p></div>',
		$blocksprig_wrapper, // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by get_block_wrapper_attributes().
		esc_html__( 'No posts found.', 'blocksprig' )
	);
	return;
}
?>
<div <?php echo $blocksprig_wrapper; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by get_block_wrapper_attributes(). ?>>
	<div class="blocksprig-posts__grid">
		<?php
		while ( $blocksprig_query->have_posts() ) :
			$blocksprig_query->the_post();
			?>
			<article class="blocksprig-posts__item">
				<?php if ( $attributes['showImage'] && has_post_thumbnail() ) : ?>
					<a class="blocksprig-posts__image" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true">
						<?php the_post_thumbnail( 'medium_large', array( 'loading' => 'lazy' ) ); ?>
					</a>
				<?php endif; ?>

				<div class="blocksprig-posts__body">
					<?php if ( $attributes['showDate'] || $attributes['showAuthor'] ) : ?>
						<div class="blocksprig-posts__meta">
							<?php if ( $attributes['showDate'] ) : ?>
								<time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date() ); ?></time>
							<?php endif; ?>
							<?php if ( $attributes['showAuthor'] ) : ?>
								<span class="blocksprig-posts__author"><?php echo esc_html( get_the_author() ); ?></span>
							<?php endif; ?>
						</div>
					<?php endif; ?>

					<h3 class="blocksprig-posts__title">
						<a href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
					</h3>

					<?php if ( $attributes['showExcerpt'] ) : ?>
						<p class="blocksprig-posts__excerpt">
							<?php echo esc_html( wp_trim_words( get_the_excerpt(), absint( $attributes['excerptLength'] ), '…' ) ); ?>
						</p>
					<?php endif; ?>
				</div>
			</article>
		<?php endwhile; ?>
	</div>
</div>
<?php
wp_reset_postdata();
