<?php
/**
 * Server-side rendering for a link list item.
 *
 * @package MITlib Blocks
 */

$title       = trim( $attributes['title'] ?? '' );
$url         = esc_url( $attributes['url'] ?? '' );
$description = $attributes['description'] ?? '';
$item_allowed_html = array(
	'em' => array(),
	'i'  => array(),
);

if ( '' === $title || '' === $url ) {
	return;
}
?>
<li <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Wrapper attributes are escaped by WordPress. ?>>
	<div class="link-item-text">
		<a href="<?php echo $url; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- URL was escaped above. ?>"><?php echo wp_kses( $title, $item_allowed_html ); ?></a>
		<?php if ( '' !== $description ) : ?>
			<p><?php echo wp_kses( $description, $item_allowed_html ); ?></p>
		<?php endif; ?>
	</div>
	<i class="link-item-arrow fa-solid fa-arrow-right" aria-hidden="true"></i>
</li>