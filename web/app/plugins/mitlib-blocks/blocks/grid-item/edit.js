import {
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
	RichText,
	useBlockProps,
} from '@wordpress/block-editor';
import {
	BaseControl,
	Button,
	PanelBody,
	TextareaControl,
	TextControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

export default function Edit( { attributes, setAttributes } ) {
	const { title, description, linkUrl, imageId, imageUrl, imageAlt } =
		attributes;

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Grid item', 'mitlib-blocks' ) }>
					<TextControl
						label={ __( 'Title (required)', 'mitlib-blocks' ) }
						value={ title }
						onChange={ ( value ) =>
							setAttributes( { title: value } )
						}
						onBlur={ () => {
							if ( ! title.trim() ) {
								setAttributes( { title: 'Grid item' } );
							}
						} }
						help={ __(
							'<em> and <i> tags are allowed.',
							'mitlib-blocks'
						) }
					/>
					<TextareaControl
						label={ __( 'Description', 'mitlib-blocks' ) }
						value={ description }
						onChange={ ( value ) =>
							setAttributes( { description: value } )
						}
						help={ __(
							'<em> and <i> tags are allowed.',
							'mitlib-blocks'
						) }
					/>
					<TextControl
						label={ __( 'Link URL', 'mitlib-blocks' ) }
						type="url"
						value={ linkUrl }
						onChange={ ( value ) =>
							setAttributes( { linkUrl: value } )
						}
					/>
					<BaseControl
						id="grid-item-image"
						label={ __( 'Image to display', 'mitlib-blocks' ) }
					>
						{ imageUrl && (
							<img
								src={ imageUrl }
								alt={ imageAlt }
								style={ {
									display: 'block',
									height: 'auto',
									marginBottom: '8px',
									maxWidth: '100%',
								} }
							/>
						) }
						<MediaUploadCheck>
							<MediaUpload
								allowedTypes={ [ 'image' ] }
								value={ imageId }
								onSelect={ ( media ) =>
									setAttributes( {
										imageId: media.id,
										imageUrl: media.url,
										imageAlt: media.alt || '',
									} )
								}
								render={ ( { open } ) => (
									<Button
										variant="secondary"
										onClick={ open }
									>
										{ imageUrl
											? __(
													'Replace image',
													'mitlib-blocks'
												)
											: __(
													'Select image',
													'mitlib-blocks'
												) }
									</Button>
								) }
							/>
							{ imageUrl && (
								<Button
									variant="tertiary"
									isDestructive
									onClick={ () =>
										setAttributes( {
											imageId: 0,
											imageUrl: '',
											imageAlt: '',
										} )
									}
								>
									{ __( 'Remove image', 'mitlib-blocks' ) }
								</Button>
							) }
						</MediaUploadCheck>
					</BaseControl>
				</PanelBody>
			</InspectorControls>
			<div { ...useBlockProps() }>
				{ imageUrl && <img src={ imageUrl } alt={ imageAlt } /> }
				<div className="grid-item-content">
					<div className="grid-item-text">
						<RichText.Content tagName="h3" value={ title } />
						{ description && (
							<RichText.Content
								tagName="p"
								value={ description }
							/>
						) }
					</div>
					{ linkUrl && (
						<i
							className="fa-regular fa-arrow-right"
							aria-hidden="true"
						/>
					) }
				</div>
			</div>
		</>
	);
}
