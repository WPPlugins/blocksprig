/**
 * Closes sibling items when one opens (unless "allow multiple" is enabled).
 */
document.addEventListener( 'DOMContentLoaded', () => {
	document
		.querySelectorAll( '.blocksprig-faq[data-allow-multiple="false"]' )
		.forEach( ( faq ) => {
			const items = Array.from(
				faq.querySelectorAll( '.blocksprig-faq__item' )
			);

			items.forEach( ( item ) => {
				item.addEventListener( 'toggle', () => {
					if ( ! item.open ) {
						return;
					}
					items.forEach( ( other ) => {
						if ( other !== item && other.open ) {
							other.open = false;
						}
					} );
				} );
			} );
		} );
} );
