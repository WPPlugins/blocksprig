import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { plans, accentColor } = attributes;

	const blockProps = useBlockProps.save( {
		className: 'blocksprig-pricing',
		style: { '--blocksprig-accent': accentColor },
	} );

	return (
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
						{ plan.featured && plan.badge && (
							<RichText.Content
								tagName="span"
								className="blocksprig-pricing__badge"
								value={ plan.badge }
							/>
						) }
						<RichText.Content
							tagName="h3"
							className="blocksprig-pricing__title"
							value={ plan.title }
						/>
						<div className="blocksprig-pricing__price">
							<RichText.Content
								tagName="span"
								className="blocksprig-pricing__currency"
								value={ plan.currency }
							/>
							<RichText.Content
								tagName="span"
								className="blocksprig-pricing__amount"
								value={ plan.price }
							/>
							<RichText.Content
								tagName="span"
								className="blocksprig-pricing__period"
								value={ plan.period }
							/>
						</div>
						{ plan.description && (
							<RichText.Content
								tagName="p"
								className="blocksprig-pricing__description"
								value={ plan.description }
							/>
						) }
						<ul className="blocksprig-pricing__features">
							{ plan.features
								.filter( Boolean )
								.map( ( feature, fIndex ) => (
									<RichText.Content
										tagName="li"
										value={ feature }
										key={ fIndex }
									/>
								) ) }
						</ul>
						{ plan.buttonText && (
							<a
								className="blocksprig-pricing__button wp-element-button"
								href={ plan.buttonUrl || '#' }
							>
								<RichText.Content value={ plan.buttonText } />
							</a>
						) }
					</div>
				) ) }
			</div>
		</div>
	);
}
