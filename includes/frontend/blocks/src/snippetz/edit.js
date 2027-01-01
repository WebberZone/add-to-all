/**
 * WordPress dependencies
 */
import { __, sprintf } from '@wordpress/i18n';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { Disabled, Placeholder, PanelBody } from '@wordpress/components';
import ServerSideRender from '@wordpress/server-side-render';
import { useEffect, useState } from '@wordpress/element';

/**
 * Internal dependencies
 */
import SnippetSelector, {
	fetchSelectorSnippets,
} from './components/SnippetSelector';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @param {Object}   props               Block props.
 * @param {Object}   props.attributes    Block attributes.
 * @param {Function} props.setAttributes Sets block attributes.
 * @return {Element} Element to render.
 */
export default function Edit( { attributes, setAttributes } ) {
	const { snippetId } = attributes;
	const blockProps = useBlockProps();
	const [ snippet, setSnippet ] = useState( null );
	const [ isLoading, setIsLoading ] = useState( Boolean( snippetId ) );

	useEffect( () => {
		if ( ! snippetId ) {
			setSnippet( null );
			setIsLoading( false );
			return undefined;
		}

		let cancelled = false;
		setIsLoading( true );

		fetchSelectorSnippets( { include: snippetId } )
			.then( ( items ) => {
				if ( cancelled ) {
					return;
				}

				const match = Array.isArray( items )
					? items.find( ( item ) => item.id === snippetId )
					: null;
				setSnippet( match || null );
				setIsLoading( false );
			} )
			.catch( () => {
				if ( ! cancelled ) {
					setSnippet( null );
					setIsLoading( false );
				}
			} );

		return () => {
			cancelled = true;
		};
	}, [ snippetId ] );

	const renderSnippetContent = () => {
		if ( ! snippetId ) {
			return (
				<Placeholder
					icon="shortcode"
					label={ __( 'WebberZone Snippetz', 'add-to-all' ) }
					instructions={ __(
						'Select a snippet from the block settings sidebar.',
						'add-to-all'
					) }
				>
					<SnippetSelector
						value={ snippetId }
						onChange={ ( value ) =>
							setAttributes( { snippetId: value } )
						}
					/>
				</Placeholder>
			);
		}

		if ( isLoading ) {
			return (
				<Placeholder
					icon="shortcode"
					label={ __( 'Loading…', 'add-to-all' ) }
				/>
			);
		}

		if ( ! snippet ) {
			return (
				<Placeholder
					icon="shortcode"
					label={ __( 'WebberZone Snippetz', 'add-to-all' ) }
					instructions={ __(
						'This snippet is not available in the insertion selector.',
						'add-to-all'
					) }
				/>
			);
		}

		const snippetType = snippet.type || 'html';
		const title = snippet.title || __( '(No title)', 'add-to-all' );

		if ( snippetType === 'js' || snippetType === 'css' ) {
			return (
				<Placeholder
					icon="shortcode"
					label={ __( 'WebberZone Snippetz', 'add-to-all' ) }
					instructions={ sprintf(
						/* translators: 1: Snippet type, 2: Snippet title */
						__(
							'This is a placeholder for a %1$s snippet with the title: %2$s',
							'add-to-all'
						),
						snippetType.toUpperCase(),
						title
					) }
				/>
			);
		}

		return (
			<Disabled>
				<ServerSideRender
					block="webberzone/snippetz"
					attributes={ attributes }
				/>
			</Disabled>
		);
	};

	return (
		<>
			<InspectorControls>
				<PanelBody
					title={ __( 'Snippet Settings', 'add-to-all' ) }
					initialOpen={ true }
				>
					<SnippetSelector
						value={ snippetId }
						onChange={ ( value ) =>
							setAttributes( { snippetId: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>{ renderSnippetContent() }</div>
		</>
	);
}
