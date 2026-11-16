import { InspectorControls, useBlockProps } from '@wordpress/block-editor';
import { PanelBody, TextareaControl, TextControl } from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function Edit( { attributes, setAttributes } ) {
	const { title, url, description } = attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Link item', 'mitlib-blocks' ) }>
					<TextControl
						label={ __( 'Title (required)', 'mitlib-blocks' ) }
						value={ title }
						required
						onChange={ ( value ) =>
							setAttributes( { title: value } )
						}
					/>
					<TextControl
						label={ __( 'URL (required)', 'mitlib-blocks' ) }
						type="url"
						value={ url }
						required
						onChange={ ( value ) =>
							setAttributes( { url: value } )
						}
					/>
					<TextareaControl
						label={ __( 'Description', 'mitlib-blocks' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
					/>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				<div className="link-item-text">
					{ title && url ? (
						<a href={ url }>{ title }</a>
					) : (
						<span>
							{ title ||
								__( 'Add a link title', 'mitlib-blocks' ) }
						</span>
					) }
					{ description && <p>{ description }</p> }
				</div>
				<i
					className="link-item-arrow fa-regular fa-arrow-right"
					aria-hidden="true"
				/>
			</div>
		</>
	);
}
