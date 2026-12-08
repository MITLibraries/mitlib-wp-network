<?php
/**
 * Server-side rendering for the featured and events section block.
 *
 * @package MITlib Blocks
 * @var array    $attributes Block attributes.
 * @var string   $content    Block default content.
 * @var WP_Block $block      Block instance.
 */

// The layout supports between three and six featured items.
$featured_count = count( $block->parsed_block['innerBlocks'] ?? array() );

$show_events = ! isset( $attributes['showEvents'] ) || $attributes['showEvents'];
$event_count = isset( $attributes['eventCount'] ) && 5 === $attributes['eventCount'] ? 5 : 2;

?><section id="featured-and-events">
	<div class="content-wrapper">
		<div class="featured-content">
			<h2><?php echo esc_html( $attributes['heading'] ); ?></h2>
			<div class="featured-items count-<?php echo esc_attr( $featured_count ); ?>">
				<?php echo $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Inner block markup is already rendered and escaped. ?>
			</div>
		</div>
		<?php if ( $show_events ) : ?>
		<div class="events">
			<div class="events-header">
				<div class="events-header-title-paragraph">
					<h2>Events &amp; Workshops</h2>
					<p>Featured classes, workshops, and speaker events</p>
				</div>
				<a class="button secondary" href="https://libraries.mit.edu/news/events/">See all events</a>
			</div>

			<?php
			// Pull upcoming events from the News site (blog 4), prioritizing pinned events.
			$news_site_id = 4;
			switch_to_blog( $news_site_id );

			$today = gmdate( 'Ymd' );

			$events_args = array(
				'posts_per_page'      => 20,
				'post_type'           => 'post',
				'post_status'         => 'publish',
				'orderby'             => 'meta_value',
				'meta_key'            => 'event_date',
				'order'               => 'ASC',
				'ignore_sticky_posts' => 1,
				'meta_query'          => array(
					array(
						'key'     => 'event_date',
						'value'   => $today,
						'compare' => '>=',
					),
				),
			);

			$events_query = new WP_Query( $events_args );

			$featured_events = array();
			$regular_events  = array();

			if ( $events_query->have_posts() ) :
				while ( $events_query->have_posts() ) :
					$events_query->the_post();
					$custom = get_post_custom();

					if ( ! isset( $custom['is_event'][0] ) || '1' !== $custom['is_event'][0] ) {
						continue;
					}

					$event_date_raw = isset( $custom['event_date'][0] ) ? $custom['event_date'][0] : '';
					if ( ! $event_date_raw || $event_date_raw < $today ) {
						continue;
					}

					$event_data = array(
						'title'      => ! empty( $custom['homepage_post_title'][0] ) ? $custom['homepage_post_title'][0] : get_the_title(),
						'url'        => ! empty( $custom['calendar_url'][0] ) ? $custom['calendar_url'][0] : get_the_permalink(),
						'event_date' => $event_date_raw,
						'start_time' => isset( $custom['event_start_time'][0] ) ? $custom['event_start_time'][0] : '',
						'end_time'   => isset( $custom['event_end_time'][0] ) ? $custom['event_end_time'][0] : '',
						'location'   => isset( $custom['event_location'][0] ) ? $custom['event_location'][0] : '',
						'excerpt'    => get_the_excerpt(),
					);

					if ( ! empty( $custom['pin_event_on_homepage'][0] ) && '1' === $custom['pin_event_on_homepage'][0] ) {
						$featured_events[] = $event_data;
					} else {
						$regular_events[] = $event_data;
					}
				endwhile;
				wp_reset_postdata();
			endif;

			if ( count( $featured_events ) >= $event_count ) {
				$display_events = array_slice( $featured_events, 0, $event_count );
			} elseif ( count( $featured_events ) > 0 ) {
				$display_events = array_merge( $featured_events, array_slice( $regular_events, 0, $event_count - count( $featured_events ) ) );
				usort(
					$display_events,
					function ( $a, $b ) {
						return strcmp( $a['event_date'], $b['event_date'] );
					}
				);
			} else {
				$display_events = array_slice( $regular_events, 0, $event_count );
			}

			if ( count( $display_events ) > 0 ) {
				foreach ( $display_events as $event ) :
					$event_dt    = DateTime::createFromFormat( 'Ymd', $event['event_date'] );
					$event_month = $event_dt ? $event_dt->format( 'M' ) : '';
					$event_day   = $event_dt ? $event_dt->format( 'j' ) : '';

					$time_display = '';
					if ( $event['start_time'] ) {
						$time_display = $event['start_time'];
						if ( $event['end_time'] ) {
							$time_display .= ' &#150; ' . $event['end_time'];
						}
					}
					?>

					<div class="event">
						<div class="event-date">
							<span class="event-month"><?php echo esc_html( $event_month ); ?></span>
							<span class="event-day"><?php echo esc_html( $event_day ); ?></span>
							<span class="event-weekday"><?php echo esc_html( $event_dt ? $event_dt->format( 'D' ) : '' ); ?></span>
						</div>
						<div class="event-details">
							<h3><a href="<?php echo esc_url( $event['url'] ); ?>"><?php echo esc_html( mb_strimwidth( $event['title'], 0, 75, '…' ) ); ?></a></h3>
							<p><?php echo esc_html( $event['excerpt'] ); ?></p>
							<?php if ( $time_display || $event['location'] ) : ?>
							<div class="event-metadata">
								<?php if ( $time_display ) : ?>
								<span class="event-time"><i class="fa-light fa-clock" role="img" aria-label="Event time"></i><?php echo wp_kses( $time_display, array() ); ?></span>
								<?php endif; ?>
								<?php if ( $event['location'] ) : ?>
								<span class="event-location"><i class="fa-light fa-map-pin" role="img" aria-label="Event location"></i><?php echo esc_html( $event['location'] ); ?></span>
								<?php endif; ?>
							</div>
							<?php endif; ?>
						</div>
					</div>

					<?php
				endforeach;
			} else {
				?>

				<div class="no-events">
					<h3>Nothing scheduled at the moment</h3>
					<p>Check back later or <a href="/news/subscribe">sign up for our newsletter</a> to stay on top of new events</p>
				</div>

				<?php
			}

			restore_current_blog();
			?>
		</div>
		<?php endif; ?>
	</div>
</section>
