import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	BlockControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import {
	PanelBody,
	TextControl,
	ToggleControl,
	RangeControl,
	SelectControl,
	Button,
	ToolbarGroup,
	ToolbarButton,
} from '@wordpress/components';
import { getBackgroundStyle } from './utils';

export default function Edit( { attributes, setAttributes } ) {
	const {
		heading,
		text,
		buttonText,
		buttonUrl,
		opensInNewTab,
		layout,
		imageId,
		imageUrl,
		overlayOpacity,
	} = attributes;

	const blockProps = useBlockProps( {
		className: `blocksprig-cta blocksprig-cta--${ layout }${
			imageUrl ? ' has-image' : ''
		}`,
		style: getBackgroundStyle( imageUrl ),
	} );

	const onSelectImage = ( media ) =>
		setAttributes( { imageId: media.id, imageUrl: media.url } );
	const removeImage = () =>
		setAttributes( { imageId: undefined, imageUrl: undefined } );

	return (
		<>
			<BlockControls>
				<ToolbarGroup>
					<ToolbarButton
						icon="align-center"
						label={ __( 'Centered layout', 'blocksprig' ) }
						isPressed={ layout === 'centered' }
						onClick={ () =>
							setAttributes( { layout: 'centered' } )
						}
					/>
					<ToolbarButton
						icon="align-pull-left"
						label={ __( 'Split layout', 'blocksprig' ) }
						isPressed={ layout === 'split' }
						onClick={ () => setAttributes( { layout: 'split' } ) }
					/>
				</ToolbarGroup>
			</BlockControls>

			<InspectorControls>
				<PanelBody title={ __( 'Button', 'blocksprig' ) }>
					<TextControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						type="url"
						label={ __( 'Button URL', 'blocksprig' ) }
						value={ buttonUrl }
						onChange={ ( value ) =>
							setAttributes( { buttonUrl: value } )
						}
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Open in new tab', 'blocksprig' ) }
						checked={ opensInNewTab }
						onChange={ ( value ) =>
							setAttributes( { opensInNewTab: value } )
						}
					/>
				</PanelBody>
				<PanelBody title={ __( 'Layout & background', 'blocksprig' ) }>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Layout', 'blocksprig' ) }
						value={ layout }
						options={ [
							{
								label: __( 'Centered', 'blocksprig' ),
								value: 'centered',
							},
							{
								label: __(
									'Split (text left, button right)',
									'blocksprig'
								),
								value: 'split',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { layout: value } )
						}
					/>
					<MediaUploadCheck>
						<MediaUpload
							onSelect={ onSelectImage }
							allowedTypes={ [ 'image' ] }
							value={ imageId }
							render={ ( { open } ) => (
								<Button variant="secondary" onClick={ open }>
									{ imageUrl
										? __(
												'Replace background image',
												'blocksprig'
										  )
										: __(
												'Set background image',
												'blocksprig'
										  ) }
								</Button>
							) }
						/>
					</MediaUploadCheck>
					{ imageUrl && (
						<>
							<Button
								variant="link"
								isDestructive
								onClick={ removeImage }
							>
								{ __( 'Remove image', 'blocksprig' ) }
							</Button>
							<RangeControl
								__nextHasNoMarginBottom
								__next40pxDefaultSize
								label={ __( 'Overlay opacity', 'blocksprig' ) }
								value={ overlayOpacity }
								min={ 0 }
								max={ 90 }
								step={ 10 }
								onChange={ ( value ) =>
									setAttributes( { overlayOpacity: value } )
								}
							/>
						</>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				{ imageUrl && (
					<span
						className="blocksprig-cta__overlay"
						style={ { opacity: overlayOpacity / 100 } }
						aria-hidden="true"
					/>
				) }
				<div className="blocksprig-cta__content">
					<RichText
						tagName="h2"
						className="blocksprig-cta__heading"
						value={ heading }
						placeholder={ __( 'Heading', 'blocksprig' ) }
						onChange={ ( value ) =>
							setAttributes( { heading: value } )
						}
					/>
					<RichText
						tagName="p"
						className="blocksprig-cta__text"
						value={ text }
						placeholder={ __( 'Supporting text', 'blocksprig' ) }
						onChange={ ( value ) =>
							setAttributes( { text: value } )
						}
					/>
				</div>
				<div className="blocksprig-cta__actions">
					<RichText
						tagName="span"
						className="blocksprig-cta__button wp-element-button"
						value={ buttonText }
						allowedFormats={ [] }
						placeholder={ __( 'Button text', 'blocksprig' ) }
						onChange={ ( value ) =>
							setAttributes( { buttonText: value } )
						}
					/>
				</div>
			</div>
		</>
	);
}
