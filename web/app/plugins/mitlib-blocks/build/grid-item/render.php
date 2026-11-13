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
?>
<div <?php echo get_block_wrapper_attributes(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Wrapper attributes are escaped by WordPress. ?>>
	<?php if ( '' !== $image_url ) : ?>
		<img src="<?php echo esc_url( $image_url ); ?>" alt="<?php echo esc_attr( $image_alt ); ?>" />
	<?php endif; ?>
	<div class="grid-item-content">
		<div class="grid-item-text">
			<h3>
				<?php if ( '' !== $link_url ) : ?>
					<a class="grid-item-link" href="<?php echo $link_url; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- URL was escaped above. ?>"><?php echo esc_html( $item_title ); ?></a>
				<?php else : ?>
					<?php echo esc_html( $item_title ); ?>
				<?php endif; ?>
			</h3>
			<?php if ( '' !== $description ) : ?>
				<p><?php echo esc_html( $description ); ?></p>
			<?php endif; ?>
		</div>
		<?php if ( '' !== $link_url ) : ?>
			<i class="fa-solid fa-circle-arrow-right" aria-hidden="true"></i>
		<?php endif; ?>
	</div>
</div>