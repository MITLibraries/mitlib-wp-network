<?php
/**
 * Server-side rendering for the content grid.
 *
 * @package MITlib Blocks
 */

$columns = max( 1, min( 4, (int) ( $attributes['columns'] ?? 3 ) ) );
?>
<div <?php echo get_block_wrapper_attributes( array( 'class' => 'has-' . $columns . '-columns' ) ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Wrapper attributes are escaped by WordPress. ?>>
	<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks are already rendered. ?>
</div>