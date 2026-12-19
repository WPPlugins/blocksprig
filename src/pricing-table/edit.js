import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	PanelColorSettings,
} from '@wordpress/block-editor';
import { Button, ToggleControl, TextControl } from '@wordpress/components';
import { ItemControls, updateItem } from '../shared/repeater';

const NEW_PLAN = {
	title: 'New plan',
	currency: '$',
	price: '0',
	period: '/month',
	description: '',
	features: [ 'Feature' ],
	buttonText: 'Get started',
	buttonUrl: '#',
	featured: false,
	badge: '',
};

export default function Edit( { attributes, setAttributes } ) {
	const { plans, accentColor } = attributes;
	const setPlans = ( items ) => setAttributes( { plans: items } );
	const patchPlan = ( index, patch ) =>
		setPlans( updateItem( plans, index, patch ) );

	const blockProps = useBlockProps( {
		className: 'blocksprig-pricing',
		style: { '--blocksprig-accent': accentColor },
	} );

	return (
		<>
			<InspectorControls group="color">
				<PanelColorSettings
					__experimentalIsRenderedInSidebar
					title={ __( 'Accent', 'blocksprig' ) }
					colorSettings={ [
						{
							value: accentColor,
							onChange: ( value ) =>
								setAttributes( {
									accentColor: value || '#4f46e5',
								} ),
							label: __( 'Accent color', 'blocksprig' ),
						},
					] }
				/>
			</InspectorControls>

			<div { ...blockProps }>
				<div
					className="blocksprig-pricing__grid"
					style={ { '--blocksprig-columns': plans.length } }
				>
					{ plans.map( ( plan, index ) => (
						<div
							key={ index }
							className={ `blocksprig-pricing__plan${
								plan.featured ? ' is-featured' : ''
							}` }
						>
							<ItemControls
								index={ index }
								items={ plans }
								onChange={ setPlans }
							/>
							{ plan.featured && (
								<RichText
									tagName="span"
									className="blocksprig-pricing__badge"
									value={ plan.badge }
									allowedFormats={ [] }
									placeholder={ __( 'Badge', 'blocksprig' ) }
									onChange={ ( badge ) =>
										patchPlan( index, { badge } )
									}
								/>
							) }
							<RichText
								tagName="h3"
								className="blocksprig-pricing__title"
								value={ plan.title }
								allowedFormats={ [] }
								placeholder={ __( 'Plan name', 'blocksprig' ) }
								onChange={ ( title ) =>
									patchPlan( index, { title } )
								}
							/>
							<div className="blocksprig-pricing__price">
								<RichText
									tagName="span"
									className="blocksprig-pricing__currency"
									value={ plan.currency }
									allowedFormats={ [] }
									onChange={ ( currency ) =>
										patchPlan( index, { currency } )
									}
								/>
								<RichText
									tagName="span"
									className="blocksprig-pricing__amount"
									value={ plan.price }
									allowedFormats={ [] }
									onChange={ ( price ) =>
										patchPlan( index, { price } )
									}
								/>
								<RichText
									tagName="span"
									className="blocksprig-pricing__period"
									value={ plan.period }
									allowedFormats={ [] }
									onChange={ ( period ) =>
										patchPlan( index, { period } )
									}
								/>
							</div>
							<RichText
								tagName="p"
								className="blocksprig-pricing__description"
								value={ plan.description }
								placeholder={ __(
									'Short description',
									'blocksprig'
								) }
								onChange={ ( description ) =>
									patchPlan( index, { description } )
								}
							/>
							<ul className="blocksprig-pricing__features">
								{ plan.features.map( ( feature, fIndex ) => (
									<li key={ fIndex }>
										<RichText
											tagName="span"
											value={ feature }
											placeholder={ __(
												'Feature',
												'blocksprig'
											) }
											onChange={ ( value ) =>
												patchPlan( index, {
													features: plan.features.map(
														( f, i ) =>
															i === fIndex
																? value
																: f
													),
												} )
											}
										/>
										<Button
											size="small"
											icon="no-alt"
											label={ __(
												'Remove feature',
												'blocksprig'
											) }
											onClick={ () =>
												patchPlan( index, {
													features:
														plan.features.filter(
															( _, i ) =>
																i !== fIndex
														),
												} )
											}
										/>
									</li>
								) ) }
							</ul>
							<Button
								variant="link"
								onClick={ () =>
									patchPlan( index, {
										features: [ ...plan.features, '' ],
									} )
								}
							>
								{ __( '+ Add feature', 'blocksprig' ) }
							</Button>
							<RichText
								tagName="span"
								className="blocksprig-pricing__button wp-element-button"
								value={ plan.buttonText }
								allowedFormats={ [] }
								placeholder={ __(
									'Button text',
									'blocksprig'
								) }
								onChange={ ( buttonText ) =>
									patchPlan( index, { buttonText } )
								}
							/>
							<div className="blocksprig-editor-fields">
								<TextControl
									__nextHasNoMarginBottom
									__next40pxDefaultSize
									type="url"
									label={ __( 'Button URL', 'blocksprig' ) }
									value={ plan.buttonUrl }
									onChange={ ( buttonUrl ) =>
										patchPlan( index, { buttonUrl } )
									}
								/>
								<ToggleControl
									__nextHasNoMarginBottom
									label={ __(
										'Featured plan',
										'blocksprig'
									) }
									checked={ plan.featured }
									onChange={ ( featured ) =>
										patchPlan( index, { featured } )
									}
								/>
							</div>
						</div>
					) ) }
				</div>
				{ plans.length < 4 && (
					<Button
						className="blocksprig-add-item"
						variant="secondary"
						icon="plus"
						onClick={ () =>
							setPlans( [ ...plans, { ...NEW_PLAN } ] )
						}
					>
						{ __( 'Add plan', 'blocksprig' ) }
					</Button>
				) }
			</div>
		</>
	);
}
