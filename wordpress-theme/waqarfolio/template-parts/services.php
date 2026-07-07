<?php
/**
 * Services: icon cards with hover lift. Managed under the "Services" menu.
 */

$wf_services = waqarfolio_items( 'wf_service', 'services' );
if ( ! $wf_services ) {
	return;
}

$wf_icon_paths = array(
	'search'        => 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM21 21l-4.35-4.35',
	'code'          => 'm8 6-6 6 6 6M16 6l6 6-6 6',
	'shopping-cart' => 'M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L21 8H6M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM18 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
	'camera'        => 'M4 8a2 2 0 0 1 2-2h1l1.5-2h7L17 6h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8ZM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
	'workflow'      => 'M4 5h5v5H4V5ZM15 14h5v5h-5v-5ZM6.5 10v4a1 1 0 0 0 1 1H13M17.5 14v-4a1 1 0 0 0-1-1H11',
	'target'        => 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
);
?>
<section id="services" class="bg-white py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Services</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">Where I plug into your growth</h2>
			<p class="text-base text-navy/70 md:text-lg">Six focus areas, one goal: turn your website into your hardest working sales channel.</p>
		</div>

		<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			<?php foreach ( $wf_services as $service ) : ?>
				<?php
				$wf_icon = isset( $service['icon'], $wf_icon_paths[ $service['icon'] ] ) ? $wf_icon_paths[ $service['icon'] ] : $wf_icon_paths['search'];
				?>
				<div class="wf-reveal group h-full rounded-2xl border border-navy/5 bg-offwhite p-8 shadow-premium transition-all duration-300 hover:-translate-y-2 hover:shadow-premium-lg">
					<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-orange/10 text-orange transition-colors group-hover:bg-orange group-hover:text-white">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-6 w-6" aria-hidden="true"><path d="<?php echo esc_attr( $wf_icon ); ?>"/></svg>
					</div>
					<h3 class="mt-6 text-lg font-semibold text-navy"><?php echo esc_html( $service['title'] ); ?></h3>
					<p class="mt-3 text-sm leading-relaxed text-navy/70"><?php echo esc_html( isset( $service['summary'] ) ? $service['summary'] : '' ); ?></p>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
