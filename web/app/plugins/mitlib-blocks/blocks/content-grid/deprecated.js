import { useBlockProps, useInnerBlocksProps } from '@wordpress/block-editor';

export default [
	{
		apiVersion: 3,
		attributes: {
			columns: { type: 'number', default: 3 },
		},
		supports: { html: false },
		save( { attributes } ) {
			const blockProps = useBlockProps.save( {
				className: `has-${ attributes.columns }-columns`,
			} );
			const innerBlocksProps = useInnerBlocksProps.save( blockProps );

			return <div { ...innerBlocksProps } />;
		},
	},
];
