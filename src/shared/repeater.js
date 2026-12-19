/**
 * Small helpers for editing array attributes ("repeater" fields) immutably.
 */
import { __ } from '@wordpress/i18n';
import { Button } from '@wordpress/components';

export const updateItem = ( items, index, patch ) =>
	items.map( ( item, i ) => ( i === index ? { ...item, ...patch } : item ) );

export const removeItem = ( items, index ) =>
	items.filter( ( _, i ) => i !== index );

export const moveItem = ( items, from, to ) => {
	if ( to < 0 || to >= items.length ) {
		return items;
	}
	const next = [ ...items ];
	const [ moved ] = next.splice( from, 1 );
	next.splice( to, 0, moved );
	return next;
};

/**
 * Move up / move down / remove buttons shown above each repeater item.
 *
 * @param {Object}   props
 * @param {number}   props.index    Item index.
 * @param {Array}    props.items    All items.
 * @param {Function} props.onChange Receives the new items array.
 * @param {number}   props.min      Minimum number of items to keep.
 */
export function ItemControls( { index, items, onChange, min = 1 } ) {
	return (
		<div className="blocksprig-item-controls">
			<Button
				size="small"
				icon="arrow-up-alt2"
				label={ __( 'Move up', 'blocksprig' ) }
				disabled={ index === 0 }
				onClick={ () =>
					onChange( moveItem( items, index, index - 1 ) )
				}
			/>
			<Button
				size="small"
				icon="arrow-down-alt2"
				label={ __( 'Move down', 'blocksprig' ) }
				disabled={ index === items.length - 1 }
				onClick={ () =>
					onChange( moveItem( items, index, index + 1 ) )
				}
			/>
			<Button
				size="small"
				icon="trash"
				isDestructive
				label={ __( 'Remove', 'blocksprig' ) }
				disabled={ items.length <= min }
				onClick={ () => onChange( removeItem( items, index ) ) }
			/>
		</div>
	);
}
