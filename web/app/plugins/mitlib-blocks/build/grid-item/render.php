<?php
/**
 * Server-side rendering for a grid item.
 *
 * @package MITlib Blocks
 */

$item_title  = $attributes['title'] ?? 'Grid item';
$description = $attributes['description'] ?? '';
$link_url    = esc_url( $attributes['linkUrl'] ?? '' );
$image_url   = $attributes['imageUrl'] ?? '';
$image_alt   = $attributes['imageAlt'] ?? '';
$item_allowed_html = array(
	'em' => array(),
	'i'  => array(),
);
?>
<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Wrapper attributes are escaped by WordPress. ?>>
	<?php if ( '' !== $image_url ) : ?>
		<img src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo esc_attr( $image_alt ); ?>" />
	<?php endif; ?>
	<div class="grid-item-content">
		<div class="grid-item-text">
			<h3>
				<?php if ( '' !== $link_url ) : ?>
					<a class="grid-item-link" href="<?php echo $link_url; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- URL was escaped above. ?>"><?php echo wp_kses( $item_title, $item_allowed_html ); ?></a>
				<?php else : ?>
					<?php echo wp_kses( $item_title, $item_allowed_html ); ?>
				<?php endif; ?>
			</h3>
			<?php if ( '' !== $description ) : ?>
				<p><?php echo wp_kses( $description, $item_allowed_html ); ?></p>
			<?php endif; ?>
		</div>
		<?php if ( '' !== $link_url ) : ?>
			<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
		<?php endif; ?>
	</div>
</div>