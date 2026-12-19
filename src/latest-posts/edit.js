import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import {
	PanelBody,
	RangeControl,
	SelectControl,
	ToggleControl,
	Disabled,
} from '@wordpress/components';
import { useSelect } from '@wordpress/data';
import { store as coreStore } from '@wordpress/core-data';
import ServerSideRender from '@wordpress/server-side-render';
import metadata from './block.json';

export default function Edit( { attributes, setAttributes } ) {
	const {
		postsToShow,
		category,
		orderBy,
		order,
		columns,
		showImage,
		showExcerpt,
		excerptLength,
		showDate,
		showAuthor,
		excludeCurrent,
	} = attributes;

	const categories = useSelect(
		( select ) =>
			select( coreStore ).getEntityRecords( 'taxonomy', 'category', {
				per_page: 100,
				hide_empty: true,
				_fields: 'id,name',
			} ),
		[]
	);

	const categoryOptions = [
		{ label: __( 'All categories', 'blocksprig' ), value: 0 },
		...( categories || [] ).map( ( term ) => ( {
			label: term.name,
			value: term.id,
		} ) ),
	];

	const set = ( key ) => ( value ) => setAttributes( { [ key ]: value } );

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Query', 'blocksprig' ) }>
					<RangeControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Number of posts', 'blocksprig' ) }
						value={ postsToShow }
						min={ 1 }
						max={ 24 }
						onChange={ set( 'postsToShow' ) }
					/>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Category', 'blocksprig' ) }
						value={ category }
						options={ categoryOptions }
						onChange={ ( value ) =>
							setAttributes( {
								category: parseInt( value, 10 ) || 0,
							} )
						}
					/>
					<SelectControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Order by', 'blocksprig' ) }
						value={ `${ orderBy }/${ order }` }
						options={ [
							{
								label: __( 'Newest to oldest', 'blocksprig' ),
								value: 'date/desc',
							},
							{
								label: __( 'Oldest to newest', 'blocksprig' ),
								value: 'date/asc',
							},
							{
								label: __( 'A → Z', 'blocksprig' ),
								value: 'title/asc',
							},
							{
								label: __( 'Z → A', 'blocksprig' ),
								value: 'title/desc',
							},
							{
								label: __( 'Most commented', 'blocksprig' ),
								value: 'comment_count/desc',
							},
							{
								label: __( 'Random', 'blocksprig' ),
								value: 'rand/desc',
							},
						] }
						onChange={ ( value ) => {
							const [ newOrderBy, newOrder ] = value.split( '/' );
							setAttributes( {
								orderBy: newOrderBy,
								order: newOrder,
							} );
						} }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Exclude current post', 'blocksprig' ) }
						checked={ excludeCurrent }
						onChange={ set( 'excludeCurrent' ) }
					/>
				</PanelBody>
				<PanelBody title={ __( 'Display', 'blocksprig' ) }>
					<RangeControl
						__nextHasNoMarginBottom
						__next40pxDefaultSize
						label={ __( 'Columns', 'blocksprig' ) }
						value={ columns }
						min={ 1 }
						max={ 4 }
						onChange={ set( 'columns' ) }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show featured image', 'blocksprig' ) }
						checked={ showImage }
						onChange={ set( 'showImage' ) }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show date', 'blocksprig' ) }
						checked={ showDate }
						onChange={ set( 'showDate' ) }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show author', 'blocksprig' ) }
						checked={ showAuthor }
						onChange={ set( 'showAuthor' ) }
					/>
					<ToggleControl
						__nextHasNoMarginBottom
						label={ __( 'Show excerpt', 'blocksprig' ) }
						checked={ showExcerpt }
						onChange={ set( 'showExcerpt' ) }
					/>
					{ showExcerpt && (
						<RangeControl
							__nextHasNoMarginBottom
							__next40pxDefaultSize
							label={ __(
								'Excerpt length (words)',
								'blocksprig'
							) }
							value={ excerptLength }
							min={ 5 }
							max={ 60 }
							onChange={ set( 'excerptLength' ) }
						/>
					) }
				</PanelBody>
			</InspectorControls>

			<div { ...useBlockProps() }>
				<Disabled>
					<ServerSideRender
						block={ metadata.name }
						attributes={ attributes }
						skipBlockSupportAttributes
					/>
				</Disabled>
			</div>
		</>
	);
}
