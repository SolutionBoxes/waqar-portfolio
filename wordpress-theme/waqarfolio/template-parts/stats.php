<?php
/**
 * Stats bar: animated counters.
 * Lines parse as "Label: number: suffix: prefix" (suffix and prefix optional).
 */

$wf_stats = array();
foreach ( waqarfolio_lines( waqarfolio_get( 'stats_lines' ) ) as $line ) {
	$parts = array_map( 'trim', explode( ':', $line, 4 ) );
	if ( count( $parts ) >= 2 ) {
		$wf_stats[] = array(
			'label'  => $parts[0],
			'value'  => (float) preg_replace( '/[^0-9.]/', '', $parts[1] ),
			'suffix' => isset( $parts[2] ) ? $parts[2] : '',
			'prefix' => isset( $parts[3] ) ? $parts[3] . ' ' : '',
		);
	}
}
if ( ! $wf_stats ) {
	return;
}
?>
<section class="bg-navy py-16 md:py-20">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
			<?php foreach ( $wf_stats as $stat ) : ?>
				<div class="wf-reveal text-center">
					<p class="font-display text-3xl font-bold text-white sm:text-4xl">
						<span class="wf-counter" data-target="<?php echo esc_attr( $stat['value'] ); ?>" data-prefix="<?php echo esc_attr( $stat['prefix'] ); ?>" data-suffix="<?php echo esc_attr( $stat['suffix'] ); ?>">
							<?php echo esc_html( $stat['prefix'] . '0' . $stat['suffix'] ); ?>
						</span>
					</p>
					<p class="mt-2 text-xs font-medium uppercase tracking-wide text-white/60 sm:text-sm"><?php echo esc_html( $stat['label'] ); ?></p>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
