<?php
/**
 * Server-side rendering for the content grid.
 *
 * @package MITlib Blocks
 */

$columns = max( 1, min( 4, (int) ( $attributes['columns'] ?? 3 ) ) );
$legacy_wrapper = isset( $block->parsed_block['innerContent'][0] )
	&& 0 === strpos( ltrim( $block->parsed_block['innerContent'][0] ?? '' ), '<div ' );

if ( $legacy_wrapper ) {
	echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Existing wrapper and inner blocks are already rendered.
	return;
}
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'has-' . $columns . '-columns' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Wrapper attributes are escaped by WordPress. ?>>
	<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
</div>