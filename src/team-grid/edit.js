import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import {
	PanelBody,
	RangeControl,
	SelectControl,
	TextControl,
	Button,
} from '@wordpress/components';
import { ItemControls, updateItem } from '../shared/repeater';

const EMPTY_MEMBER = {
	name: '',
	role: '',
	bio: '',
	imageId: 0,
	imageUrl: '',
	imageAlt: '',
	linkedin: '',
	twitter: '',
};

export default function Edit( { attributes, setAttributes } ) {
	const { members, columns, imageShape } = attributes;
	const setMembers = ( items ) => setAttributes( { members: items } );
	const patch = ( index, values ) =>
		setMembers( updateItem( members, index, values ) );

	const blockProps = useBlockProps( {
		className: `blocksprig-team blocksprig-team--${ imageShape }`,
		style: { '--blocksprig-columns': columns },
	} );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Grid settings', 'blocksprig' ) }>
					<RangeControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Columns', 'blocksprig' ) }
						value={ columns }
						min={ 1 }
						max={ 4 }
						onChange={ ( value ) =>
							setAttributes( { columns: value } )
						}
					/>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Image shape', 'blocksprig' ) }
						value={ imageShape }
						options={ [
							{
								label: __( 'Circle', 'blocksprig' ),
								value: 'circle',
							},
							{
								label: __( 'Rounded', 'blocksprig' ),
								value: 'rounded',
							},
							{
								label: __( 'Square', 'blocksprig' ),
								value: 'square',
							},
						] }
						onChange={ ( value ) =>
							setAttributes( { imageShape: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="blocksprig-team__grid">
					{ members.map( ( member, index ) => (
						<div className="blocksprig-team__member" key={ index }>
							<ItemControls
								index={ index }
								items={ members }
								onChange={ setMembers }
							/>
							<MediaUploadCheck>
								<MediaUpload
									allowedTypes={ [ 'image' ] }
									value={ member.imageId }
									onSelect={ ( media ) =>
										patch( index, {
											imageId: media.id,
											imageUrl:
												media.sizes?.medium?.url ||
												media.url,
											imageAlt: media.alt || '',
										} )
									}
									render={ ( { open } ) => (
										<button
											type="button"
											className="blocksprig-team__photo-button"
											onClick={ open }
										>
											{ member.imageUrl ? (
												<img
													className="blocksprig-team__photo"
													src={ member.imageUrl }
													alt={ member.imageAlt }
												/>
											) : (
												<span className="blocksprig-team__photo blocksprig-team__photo--placeholder">
													{ __(
														'Add photo',
														'blocksprig'
													) }
												</span>
											) }
										</button>
									) }
								/>
							</MediaUploadCheck>
							<RichText
								tagName="h3"
								className="blocksprig-team__name"
								value={ member.name }
								allowedFormats={ [] }
								placeholder={ __( 'Name', 'blocksprig' ) }
								onChange={ ( name ) =>
									patch( index, { name } )
								}
							/>
							<RichText
								tagName="p"
								className="blocksprig-team__role"
								value={ member.role }
								allowedFormats={ [] }
								placeholder={ __( 'Role', 'blocksprig' ) }
								onChange={ ( role ) =>
									patch( index, { role } )
								}
							/>
							<RichText
								tagName="p"
								className="blocksprig-team__bio"
								value={ member.bio }
								placeholder={ __(
									'Short bio (optional)',
									'blocksprig'
								) }
								onChange={ ( bio ) => patch( index, { bio } ) }
							/>
							<div className="blocksprig-editor-fields">
								<TextControl
									__nextHasNoMarginBottom
									__next40pxDefaultSize
									type="url"
									label={ __( 'LinkedIn URL', 'blocksprig' ) }
									value={ member.linkedin }
									onChange={ ( linkedin ) =>
										patch( index, { linkedin } )
									}
								/>
								<TextControl
									__nextHasNoMarginBottom
									__next40pxDefaultSize
									type="url"
									label={ __(
										'X / Twitter URL',
										'blocksprig'
									) }
									value={ member.twitter }
									onChange={ ( twitter ) =>
										patch( index, { twitter } )
									}
								/>
							</div>
						</div>
					) ) }
				</div>
				<Button
					className="blocksprig-add-item"
					variant="secondary"
					icon="plus"
					onClick={ () =>
						setMembers( [ ...members, { ...EMPTY_MEMBER } ] )
					}
				>
					{ __( 'Add member', 'blocksprig' ) }
				</Button>
			</div>
		</>
	);
}
