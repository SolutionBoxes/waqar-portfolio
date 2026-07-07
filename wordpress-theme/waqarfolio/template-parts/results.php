<?php
/**
 * Client Results: case study cards with animated bar or line charts.
 * Managed under "Client Results". Chart values are 0-100 (relative height).
 */

$wf_results = waqarfolio_items( 'wf_result', 'results' );
if ( ! $wf_results ) {
	return;
}
?>
<section id="results" class="bg-offwhite py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Client Results</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">Numbers clients actually felt</h2>
			<p class="text-base text-navy/70 md:text-lg">Real campaign outcomes, measured in sales and inquiries, not impressions alone.</p>
		</div>

		<div class="mt-14 grid gap-8 lg:grid-cols-3">
			<?php foreach ( $wf_results as $study ) : ?>
				<?php
				$wf_points = waqarfolio_pairs( isset( $study['chart_data'] ) ? $study['chart_data'] : '' );
				$wf_type   = isset( $study['chart_type'] ) ? $study['chart_type'] : 'bars';
				?>
				<div class="wf-reveal flex h-full flex-col rounded-2xl bg-white p-8 shadow-premium">
					<span class="text-xs font-semibold uppercase tracking-wide text-orange"><?php echo esc_html( isset( $study['campaign'] ) ? $study['campaign'] : '' ); ?></span>
					<h3 class="mt-2 text-lg font-semibold text-navy"><?php echo esc_html( $study['title'] ); ?></h3>

					<p class="mt-4 font-display text-4xl font-bold text-navy"><?php echo esc_html( isset( $study['headline'] ) ? $study['headline'] : '' ); ?></p>
					<p class="text-sm text-navy/60"><?php echo esc_html( isset( $study['headline_label'] ) ? $study['headline_label'] : '' ); ?></p>

					<div class="mt-6">
						<?php if ( 'line' === $wf_type && count( $wf_points ) > 1 ) : ?>
							<?php
							// Map points onto a 300x140 grid, 10px headroom at the top.
							$wf_w      = 300;
							$wf_h      = 140;
							$wf_step   = $wf_w / ( count( $wf_points ) - 1 );
							$wf_coords = array();
							foreach ( $wf_points as $pi => $point ) {
								$wf_coords[] = array(
									'x' => round( $pi * $wf_step, 1 ),
									'y' => round( $wf_h - ( min( 100, max( 0, $point['value'] ) ) / 100 ) * ( $wf_h - 10 ), 1 ),
								);
							}
							$wf_path = '';
							foreach ( $wf_coords as $ci => $coord ) {
								$wf_path .= ( 0 === $ci ? 'M' : 'L' ) . $coord['x'] . ',' . $coord['y'] . ' ';
							}
							$wf_path = trim( $wf_path );
							?>
							<svg viewBox="0 0 <?php echo esc_attr( $wf_w ); ?> <?php echo esc_attr( $wf_h + 20 ); ?>" class="h-40 w-full" aria-hidden="true">
								<defs>
									<linearGradient id="wfAreaFill" x1="0" y1="0" x2="0" y2="1">
										<stop offset="0%" stop-color="#F7941D" stop-opacity="0.25"/>
										<stop offset="100%" stop-color="#F7941D" stop-opacity="0"/>
									</linearGradient>
								</defs>
								<path class="wf-chart-area" d="<?php echo esc_attr( $wf_path . ' L' . $wf_w . ',' . $wf_h . ' L0,' . $wf_h . ' Z' ); ?>" fill="url(#wfAreaFill)"/>
								<path class="wf-chart-line" d="<?php echo esc_attr( $wf_path ); ?>" fill="none" stroke="#F7941D" stroke-width="3" stroke-linecap="round"/>
								<?php foreach ( $wf_coords as $ci => $coord ) : ?>
									<circle class="wf-chart-dot" cx="<?php echo esc_attr( $coord['x'] ); ?>" cy="<?php echo esc_attr( $coord['y'] ); ?>" r="4" fill="#1B2A4A" stroke="#fff" stroke-width="2" style="transition-delay: <?php echo esc_attr( 400 + $ci * 200 ); ?>ms"/>
								<?php endforeach; ?>
								<?php foreach ( $wf_points as $pi => $point ) : ?>
									<text x="<?php echo esc_attr( $wf_coords[ $pi ]['x'] ); ?>" y="<?php echo esc_attr( $wf_h + 16 ); ?>" text-anchor="<?php echo esc_attr( 0 === $pi ? 'start' : ( count( $wf_points ) - 1 === $pi ? 'end' : 'middle' ) ); ?>" class="wf-chart-text"><?php echo esc_html( $point['label'] ); ?></text>
								<?php endforeach; ?>
							</svg>
						<?php else : ?>
							<div class="flex h-40 items-end gap-2">
								<?php foreach ( $wf_points as $pi => $point ) : ?>
									<div class="flex h-full flex-1 flex-col justify-end gap-2">
										<div class="wf-bar w-full rounded-t-md bg-gradient-to-t from-orange to-orange-300" data-height="<?php echo esc_attr( min( 100, max( 0, $point['value'] ) ) ); ?>" style="height: 0%; transition-delay: <?php echo esc_attr( $pi * 120 ); ?>ms"></div>
										<span class="text-center text-[10px] font-medium text-navy/50"><?php echo esc_html( $point['label'] ); ?></span>
									</div>
								<?php endforeach; ?>
							</div>
						<?php endif; ?>
						<p class="mt-3 text-xs text-navy/50"><?php echo esc_html( isset( $study['chart_label'] ) ? $study['chart_label'] : '' ); ?></p>
					</div>

					<ul class="mt-6 space-y-2 border-t border-navy/10 pt-5">
						<?php foreach ( waqarfolio_lines( isset( $study['points'] ) ? $study['points'] : '' ) as $point ) : ?>
							<li class="flex gap-2 text-sm text-navy/70">
								<span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-orange"></span>
								<?php echo esc_html( $point ); ?>
							</li>
						<?php endforeach; ?>
					</ul>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
