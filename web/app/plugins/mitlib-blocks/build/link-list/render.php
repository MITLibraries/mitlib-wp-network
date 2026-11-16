<?php
/**
 * Server-side rendering for a link list.
 *
 * @package MITlib Blocks
 */
?>
<ul <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Wrapper attributes are escaped by WordPress. ?>>
	<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner blocks render through WordPress. ?>
</ul>