import { useBlockProps, RichText } from '@wordpress/block-editor';
import { getBackgroundStyle } from './utils';

export default function save( { attributes } ) {
	const {
		heading,
		text,
		buttonText,
		buttonUrl,
		opensInNewTab,
		layout,
		imageUrl,
		overlayOpacity,
	} = attributes;

	const blockProps = useBlockProps.save( {
		className: `blocksprig-cta blocksprig-cta--${ layout }${
			imageUrl ? ' has-image' : ''
		}`,
		style: getBackgroundStyle( imageUrl ),
	} );

	return (
		<div { ...blockProps }>
			{ imageUrl && (
				<span
					className="blocksprig-cta__overlay"
					style={ { opacity: overlayOpacity / 100 } }
					aria-hidden="true"
				/>
			) }
			<div className="blocksprig-cta__content">
				<RichText.Content
					tagName="h2"
					className="blocksprig-cta__heading"
					value={ heading }
				/>
				{ text && (
					<RichText.Content
						tagName="p"
						className="blocksprig-cta__text"
						value={ text }
					/>
				) }
			</div>
			{ buttonText && (
				<div className="blocksprig-cta__actions">
					<a
						className="blocksprig-cta__button wp-element-button"
						href={ buttonUrl || '#' }
						target={ opensInNewTab ? '_blank' : undefined }
						rel={
							opensInNewTab ? 'noopener noreferrer' : undefined
						}
					>
						<RichText.Content value={ buttonText } />
					</a>
				</div>
			) }
		</div>
	);
}
