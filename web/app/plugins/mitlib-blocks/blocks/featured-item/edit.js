import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	RichText,
	InspectorControls,
	MediaUpload,
	MediaUploadCheck,
} from '@wordpress/block-editor';
import {
	BaseControl,
	PanelBody,
	SelectControl,
	TextControl,
	TextareaControl,
	Button,
} from '@wordpress/components';
import './editor.scss';

const ITEM_TYPES = [
	{ label: __( 'Spotlight', 'mitlib-blocks' ), value: 'spotlight' },
	{ label: __( 'Service', 'mitlib-blocks' ), value: 'service' },
	{ label: __( 'Resource', 'mitlib-blocks' ), value: 'resource' },
	{ label: __( 'News', 'mitlib-blocks' ), value: 'news' },
];

const IMAGE_POSITIONS = [
	{ label: __( 'None', 'mitlib-blocks' ), value: 'none' },
	{ label: __( 'Above', 'mitlib-blocks' ), value: 'above' },
	{ label: __( 'Left', 'mitlib-blocks' ), value: 'left' },
];

export default function Edit( { attributes, setAttributes } ) {
	const {
		itemType,
		title,
		description,
		linkUrl,
		imageId,
		imageUrl,
		imageAlt,
		imagePosition,
	} = attributes;

	const onSelectImage = ( media ) =>
		setAttributes( {
			imageId: media.id,
			imageUrl: media.url,
			imageAlt: media.alt || '',
		} );

	const clearImage = () =>
		setAttributes( {
			imageId: 0,
			imageUrl: '',
			imageAlt: '',
		} );

	const itemTypeLabel =
		ITEM_TYPES.find( ( type ) => type.value === itemType )?.label ??
		itemType;

	const showThumb = 'none' !== imagePosition && imageUrl;

	const blockProps = useBlockProps( {
		className: `mitlib-featured-item-card is-image-${ imagePosition }`,
	} );

	return (
		<div { ...blockProps }>
			<InspectorControls>
				<PanelBody title={ __( 'Featured Item', 'mitlib-blocks' ) }>
					<SelectControl
						label={ __( 'Item type', 'mitlib-blocks' ) }
						value={ itemType }
						options={ ITEM_TYPES }
						onChange={ ( value ) =>
							setAttributes( { itemType: value } )
						}
					/>
					<TextControl
						label={ __( 'Title', 'mitlib-blocks' ) }
						value={ title }
						onChange={ ( value ) =>
							setAttributes( { title: value } )
						}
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
						value={ linkUrl }
						onChange={ ( value ) =>
							setAttributes( { linkUrl: value } )
						}
						type="url"
					/>
					<SelectControl
						label={ __( 'Image position', 'mitlib-blocks' ) }
						value={ imagePosition }
						options={ IMAGE_POSITIONS }
						onChange={ ( value ) =>
							setAttributes( { imagePosition: value } )
						}
					/>
					<BaseControl
						id="featured-item-image"
						label={ __( 'Image to display', 'mitlib-blocks' ) }
					>
						<MediaUploadCheck>
							<MediaUpload
								onSelect={ onSelectImage }
								allowedTypes={ [ 'image' ] }
								value={ imageId }
								render={ ( { open } ) => (
									<>
										{ imageUrl && (
											<Button
												className="mitlib-featured-item-image-preview"
												onClick={ open }
												label={ __(
													'Edit image details',
													'mitlib-blocks'
												) }
												showTooltip
											>
												<img
													src={ imageUrl }
													alt={ imageAlt }
												/>
											</Button>
										) }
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
									</>
								) }
							/>
							{ imageUrl && (
								<Button
									variant="tertiary"
									isDestructive
									onClick={ clearImage }
								>
									{ __( 'Remove image', 'mitlib-blocks' ) }
								</Button>
							) }
						</MediaUploadCheck>
					</BaseControl>
				</PanelBody>
			</InspectorControls>
			{ showThumb && (
				<img
					className="mitlib-featured-item-card__thumb"
					src={ imageUrl }
					alt={ imageAlt }
				/>
			) }
			<div>
				<span className="mitlib-featured-item-card__type">
					{ itemTypeLabel }
				</span>
				<RichText.Content
					tagName="span"
					className="mitlib-featured-item-card__title"
					value={ title || __( '(No title set)', 'mitlib-blocks' ) }
				/>
				<RichText.Content
					tagName="p"
					className="mitlib-featured-item-card__description"
					value={ description }
				/>
			</div>
		</div>
	);
}
