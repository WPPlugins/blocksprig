/**
 * Frontend carousel behaviour. Only enqueued on pages that contain the block
 * (declared as `viewScript` in block.json).
 */
const prefersReducedMotion = window.matchMedia(
	'(prefers-reduced-motion: reduce)'
).matches;

function initSlider( root ) {
	const slides = Array.from(
		root.querySelectorAll( '.blocksprig-testimonials__slide' )
	);
	if ( slides.length < 2 ) {
		return;
	}

	const dots = Array.from(
		root.querySelectorAll( '.blocksprig-testimonials__dot' )
	);
	const prev = root.querySelector( '.blocksprig-testimonials__arrow--prev' );
	const next = root.querySelector( '.blocksprig-testimonials__arrow--next' );
	const autoplay = root.dataset.autoplay === 'true' && ! prefersReducedMotion;
	const interval = parseInt( root.dataset.interval, 10 ) || 5000;

	let current = 0;
	let timer = null;

	const goTo = ( index ) => {
		current = ( index + slides.length ) % slides.length;
		slides.forEach( ( slide, i ) => {
			const active = i === current;
			slide.classList.toggle( 'is-active', active );
			slide.setAttribute( 'aria-hidden', active ? 'false' : 'true' );
		} );
		dots.forEach( ( dot, i ) => {
			if ( i === current ) {
				dot.setAttribute( 'aria-current', 'true' );
			} else {
				dot.removeAttribute( 'aria-current' );
			}
		} );
	};

	const stop = () => {
		window.clearInterval( timer );
		timer = null;
	};

	const start = () => {
		if ( autoplay && ! timer ) {
			timer = window.setInterval( () => goTo( current + 1 ), interval );
		}
	};

	prev?.addEventListener( 'click', () => goTo( current - 1 ) );
	next?.addEventListener( 'click', () => goTo( current + 1 ) );
	dots.forEach( ( dot ) =>
		dot.addEventListener( 'click', () =>
			goTo( parseInt( dot.dataset.slide, 10 ) )
		)
	);

	root.addEventListener( 'keydown', ( event ) => {
		if ( event.key === 'ArrowLeft' ) {
			goTo( current - 1 );
		} else if ( event.key === 'ArrowRight' ) {
			goTo( current + 1 );
		}
	} );

	// Pause while the visitor interacts with the slider.
	root.addEventListener( 'mouseenter', stop );
	root.addEventListener( 'mouseleave', start );
	root.addEventListener( 'focusin', stop );
	root.addEventListener( 'focusout', start );

	root.classList.add( 'is-ready' );
	goTo( 0 );
	start();
}

document.addEventListener( 'DOMContentLoaded', () => {
	document
		.querySelectorAll( '.blocksprig-testimonials' )
		.forEach( initSlider );
} );
