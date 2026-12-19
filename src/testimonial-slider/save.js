import { useBlockProps, RichText } from '@wordpress/block-editor';

/*
 * Without JavaScript every testimonial is visible (progressive enhancement).
 * view.js adds the `is-ready` class and turns the list into a carousel.
 */
export default function save( { attributes } ) {
	const { testimonials, autoplay, interval, showArrows, showDots } =
		attributes;
	const hasNav = testimonials.length > 1 && ( showArrows || showDots );

	const blockProps = useBlockProps.save( {
		className: 'blocksprig-testimonials',
		role: 'region',
		'aria-roledescription': 'carousel',
		'aria-label': 'Testimonials',
		'data-autoplay': autoplay ? 'true' : 'false',
		'data-interval': String( interval ),
	} );

	return (
		<div { ...blockProps }>
			<div className="blocksprig-testimonials__track" aria-live="polite">
				{ testimonials.map( ( item, index ) => (
					<figure
						className="blocksprig-testimonials__slide"
						key={ index }
						role="group"
						aria-roledescription="slide"
						aria-label={ `${ index + 1 } of ${
							testimonials.length
						}` }
					>
						<RichText.Content
							tagName="blockquote"
							className="blocksprig-testimonials__quote"
							value={ item.quote }
						/>
						<figcaption className="blocksprig-testimonials__author">
							<RichText.Content
								tagName="cite"
								className="blocksprig-testimonials__name"
								value={ item.name }
							/>
							{ item.role && (
								<RichText.Content
									tagName="span"
									className="blocksprig-testimonials__role"
									value={ item.role }
								/>
							) }
						</figcaption>
					</figure>
				) ) }
			</div>

			{ hasNav && (
				<div className="blocksprig-testimonials__nav">
					{ showArrows && (
						<button
							type="button"
							className="blocksprig-testimonials__arrow blocksprig-testimonials__arrow--prev"
							aria-label="Previous testimonial"
						>
							<span aria-hidden="true">&#8249;</span>
						</button>
					) }
					{ showDots && (
						<div className="blocksprig-testimonials__dots">
							{ testimonials.map( ( _, index ) => (
								<button
									type="button"
									className="blocksprig-testimonials__dot"
									data-slide={ index }
									aria-label={ `Show testimonial ${
										index + 1
									}` }
									key={ index }
								/>
							) ) }
						</div>
					) }
					{ showArrows && (
						<button
							type="button"
							className="blocksprig-testimonials__arrow blocksprig-testimonials__arrow--next"
							aria-label="Next testimonial"
						>
							<span aria-hidden="true">&#8250;</span>
						</button>
					) }
				</div>
			) }
		</div>
	);
}
