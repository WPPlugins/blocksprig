import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
} from '@wordpress/block-editor';
import {
	PanelBody,
	ToggleControl,
	RangeControl,
	Button,
} from '@wordpress/components';
import { ItemControls, updateItem } from '../shared/repeater';

const EMPTY = { quote: '', name: '', role: '' };

export default function Edit( { attributes, setAttributes } ) {
	const { testimonials, autoplay, interval, showArrows, showDots } =
		attributes;
	const blockProps = useBlockProps( {
		className: 'blocksprig-testimonials is-editor',
	} );
	const setItems = ( items ) => setAttributes( { testimonials: items } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Slider settings', 'blocksprig' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Autoplay', 'blocksprig' ) }
						help={ __(
							'Autoplay is disabled automatically for visitors who prefer reduced motion.',
							'blocksprig'
						) }
						checked={ autoplay }
						onChange={ ( value ) =>
							setAttributes( { autoplay: value } )
						}
					/>
					{ autoplay && (
						<RangeControl
							__nextHasNoMarginBottom
							__next40pxDefaultSize
							label={ __( 'Interval (seconds)', 'blocksprig' ) }
							value={ interval / 1000 }
							min={ 2 }
							max={ 15 }
							onChange={ ( value ) =>
								setAttributes( {
									interval: ( value || 5 ) * 1000,
								} )
							}
						/>
					) }
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show arrows', 'blocksprig' ) }
						checked={ showArrows }
						onChange={ ( value ) =>
							setAttributes( { showArrows: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show dots', 'blocksprig' ) }
						checked={ showDots }
						onChange={ ( value ) =>
							setAttributes( { showDots: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ testimonials.map( ( item, index ) => (
					<figure
						className="blocksprig-testimonials__slide"
						key={ index }
					>
						<ItemControls
							index={ index }
							items={ testimonials }
							onChange={ setItems }
						/>
						<RichText
							tagName="blockquote"
							className="blocksprig-testimonials__quote"
							value={ item.quote }
							placeholder={ __(
								'Write the testimonial…',
								'blocksprig'
							) }
							onChange={ ( quote ) =>
								setItems(
									updateItem( testimonials, index, { quote } )
								)
							}
						/>
						<figcaption className="blocksprig-testimonials__author">
							<RichText
								tagName="cite"
								className="blocksprig-testimonials__name"
								value={ item.name }
								allowedFormats={ [] }
								placeholder={ __( 'Name', 'blocksprig' ) }
								onChange={ ( name ) =>
									setItems(
										updateItem( testimonials, index, {
											name,
										} )
									)
								}
							/>
							<RichText
								tagName="span"
								className="blocksprig-testimonials__role"
								value={ item.role }
								allowedFormats={ [] }
								placeholder={ __(
									'Role, Company',
									'blocksprig'
								) }
								onChange={ ( role ) =>
									setItems(
										updateItem( testimonials, index, {
											role,
										} )
									)
								}
							/>
						</figcaption>
					</figure>
				) ) }
				<Button
					className="blocksprig-add-item"
					variant="secondary"
					icon="plus"
					onClick={ () =>
						setItems( [ ...testimonials, { ...EMPTY } ] )
					}
				>
					{ __( 'Add testimonial', 'blocksprig' ) }
				</Button>
			</div>
		</>
	);
}
