import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
} from '@wordpress/block-editor';
import { PanelBody, ToggleControl, Button } from '@wordpress/components';
import { ItemControls, updateItem } from '../shared/repeater';

export default function Edit( { attributes, setAttributes } ) {
	const { items, enableSchema, allowMultiple, openFirst } = attributes;
	const setItems = ( next ) => setAttributes( { items: next } );
	const blockProps = useBlockProps( {
		className: 'blocksprig-faq is-editor',
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'FAQ settings', 'blocksprig' ) }>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Output FAQ schema (JSON-LD)',
							'blocksprig'
						) }
						help={ __(
							'Adds FAQPage structured data so Google can show rich results.',
							'blocksprig'
						) }
						checked={ enableSchema }
						onChange={ ( value ) =>
							setAttributes( { enableSchema: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Allow multiple open items',
							'blocksprig'
						) }
						checked={ allowMultiple }
						onChange={ ( value ) =>
							setAttributes( { allowMultiple: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __(
							'Open first item by default',
							'blocksprig'
						) }
						checked={ openFirst }
						onChange={ ( value ) =>
							setAttributes( { openFirst: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ items.map( ( item, index ) => (
					<div className="blocksprig-faq__item" key={ index }>
						<ItemControls
							index={ index }
							items={ items }
							onChange={ setItems }
						/>
						<RichText
							tagName="h3"
							className="blocksprig-faq__question"
							value={ item.question }
							allowedFormats={ [] }
							placeholder={ __( 'Question', 'blocksprig' ) }
							onChange={ ( question ) =>
								setItems(
									updateItem( items, index, { question } )
								)
							}
						/>
						<RichText
							tagName="div"
							className="blocksprig-faq__answer"
							value={ item.answer }
							allowedFormats={ [
								'core/bold',
								'core/italic',
								'core/link',
							] }
							placeholder={ __( 'Answer', 'blocksprig' ) }
							onChange={ ( answer ) =>
								setItems(
									updateItem( items, index, { answer } )
								)
							}
						/>
					</div>
				) ) }
				<Button
					className="blocksprig-add-item"
					variant="secondary"
					icon="plus"
					onClick={ () =>
						setItems( [ ...items, { question: '', answer: '' } ] )
					}
				>
					{ __( 'Add question', 'blocksprig' ) }
				</Button>
			</div>
		</>
	);
}
