/*
 * Adds an "Image Width" panel to the core image block's sidebar.
 *
 * The selected width is stored as a class on the block's className attribute,
 * so it is saved in the post markup and styled in css/image-width.css.
 */
( function ( wp ) {
	const { addFilter } = wp.hooks;
	const { createHigherOrderComponent } = wp.compose;
	const { Fragment, createElement: el } = wp.element;
	const { InspectorControls } = wp.blockEditor || wp.editor;
	const { PanelBody } = wp.components;
	// ToggleGroupControl is still experimental in WordPress 6.8, exported as __experimental* names.
	const ToggleGroupControl =
		wp.components.ToggleGroupControl ||
		wp.components.__experimentalToggleGroupControl;
	const ToggleGroupControlOption =
		wp.components.ToggleGroupControlOption ||
		wp.components.__experimentalToggleGroupControlOption;

	const WIDTH_CLASSES = {
		'full-width': 'is-width-full',
	};

	// Actual size is the default state, so it has no class.
	const WIDTH_OPTIONS = [
		{ value: 'actual-size', label: 'Actual size' },
		{ value: 'full-width', label: 'Full width' },
	];

	const getWidth = ( className = '' ) => {
		const found = Object.keys( WIDTH_CLASSES ).find( ( key ) =>
			className.split( /\s+/ ).includes( WIDTH_CLASSES[ key ] )
		);
		return found || 'actual-size';
	};

	const setWidth = ( className = '', width ) => {
		const classes = className
			.split( /\s+/ )
			.filter(
				( c ) => c && ! Object.values( WIDTH_CLASSES ).includes( c )
			);

		if ( WIDTH_CLASSES[ width ] ) {
			classes.push( WIDTH_CLASSES[ width ] );
		}

		return classes.join( ' ' ) || undefined;
	};

	const withImageWidthControls = createHigherOrderComponent(
		( BlockEdit ) => ( props ) => {
			if ( props.name !== 'core/image' ) {
				return el( BlockEdit, props );
			}

			const { attributes, setAttributes } = props;

			return el(
				Fragment,
				null,
				el( BlockEdit, props ),
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: 'Image Width', initialOpen: true },
						el(
							ToggleGroupControl,
							{
								label: 'Image width',
								hideLabelFromVision: true,
								value: getWidth( attributes.className ),
								isBlock: true,
								onChange: ( width ) =>
									setAttributes( {
										className: setWidth(
											attributes.className,
											width
										),
									} ),
							},
							WIDTH_OPTIONS.map( ( option ) =>
								el( ToggleGroupControlOption, {
									key: option.value,
									value: option.value,
									label: option.label,
								} )
							)
						)
					)
				)
			);
		},
		'withImageWidthControls'
	);

	addFilter(
		'editor.BlockEdit',
		'mitlib/image-width-controls',
		withImageWidthControls
	);
} )( window.wp );
