import { useBlockProps, RichText } from '@wordpress/block-editor';

/*
 * Uses native <details>/<summary>: keyboard and screen-reader accessible and
 * fully functional without JavaScript. view.js only adds the optional
 * "one item open at a time" behaviour.
 */
export default function save( { attributes } ) {
	const { items, allowMultiple, openFirst } = attributes;

	const blockProps = useBlockProps.save( {
		className: 'blocksprig-faq',
		'data-allow-multiple': allowMultiple ? 'true' : 'false',
	} );

	return (
		<div { ...blockProps }>
			{ items.map( ( item, index ) => (
				<details
					className="blocksprig-faq__item"
					key={ index }
					open={ openFirst && index === 0 }
				>
					<summary className="blocksprig-faq__question">
						<RichText.Content value={ item.question } />
					</summary>
					<RichText.Content
						tagName="div"
						className="blocksprig-faq__answer"
						value={ item.answer }
					/>
				</details>
			) ) }
		</div>
	);
}
