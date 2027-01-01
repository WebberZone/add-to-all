/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { ComboboxControl } from '@wordpress/components';
import { useEffect, useState } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import { addQueryArgs } from '@wordpress/url';

/**
 * Get formatted label with snippet type
 *
 * @param {Object} snippet Snippet selector item.
 * @return {string} Formatted label
 */
export const getFormattedLabel = ( snippet ) => {
	const title = snippet.title || __( '(No title)', 'add-to-all' );
	const type = snippet.type || 'html';
	return `${ title } (${ type.toUpperCase() })`;
};

/**
 * Fetch snippets the current user may insert.
 *
 * @param {Object} params Query params.
 * @return {Promise<Array>} Selector items.
 */
export const fetchSelectorSnippets = ( params = {} ) =>
	apiFetch( {
		path: addQueryArgs( '/webberzone/v1/snippet-selector', params ),
	} );

/**
 * SnippetSelector component for selecting a snippet from the available snippets.
 *
 * @param {Object}   props          Component props.
 * @param {number}   props.value    Currently selected snippet ID.
 * @param {Function} props.onChange Callback function when selection changes.
 * @return {Element} Component to render.
 */
export default function SnippetSelector( { value, onChange } ) {
	const [ searchInput, setSearchInput ] = useState( '' );
	const [ snippets, setSnippets ] = useState( [] );

	useEffect( () => {
		let cancelled = false;

		fetchSelectorSnippets( {
			search: searchInput || undefined,
			include: value || undefined,
		} )
			.then( ( items ) => {
				if ( ! cancelled ) {
					setSnippets( Array.isArray( items ) ? items : [] );
				}
			} )
			.catch( () => {
				if ( ! cancelled ) {
					setSnippets( [] );
				}
			} );

		return () => {
			cancelled = true;
		};
	}, [ searchInput, value ] );

	const options = snippets.map( ( snippet ) => ( {
		value: snippet.id,
		label: getFormattedLabel( snippet ),
	} ) );

	return (
		<ComboboxControl
			__next40pxDefaultSize
			__nextHasNoMarginBottom
			label={ __( 'Choose Snippet', 'add-to-all' ) }
			value={ value || 0 }
			onChange={ ( newValue ) =>
				onChange( newValue ? parseInt( newValue, 10 ) : 0 )
			}
			options={ options }
			onFilterValueChange={ ( inputValue ) =>
				setSearchInput( inputValue )
			}
		/>
	);
}
