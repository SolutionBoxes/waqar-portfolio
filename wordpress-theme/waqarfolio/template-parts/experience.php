<?php
/**
 * Experience: alternating vertical timeline. Managed under "Experience".
 */

$wf_jobs = waqarfolio_items( 'wf_experience', 'experience' );
if ( ! $wf_jobs ) {
	return;
}
?>
<section id="experience" class="bg-offwhite py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Experience</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">Six years, three roles, one track record</h2>
		</div>

		<div class="relative mt-16">
			<div class="absolute left-4 top-0 h-full w-px bg-navy/15 md:left-1/2 md:-translate-x-1/2"></div>

			<div class="flex flex-col gap-12">
				<?php foreach ( $wf_jobs as $i => $job ) : ?>
					<?php $wf_left = 0 === $i % 2; ?>
					<div class="relative grid gap-6 pl-12 md:grid-cols-2 md:gap-x-16 md:pl-0">
						<span class="absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-orange ring-4 ring-offwhite md:left-1/2"></span>

						<div class="wf-reveal <?php echo $wf_left ? 'wf-from-left md:col-start-1 md:pr-16 md:text-right' : 'wf-from-right md:col-start-2 md:pl-16'; ?>">
							<div class="rounded-2xl bg-white p-6 shadow-premium md:p-8">
								<span class="text-xs font-semibold uppercase tracking-wide text-orange"><?php echo esc_html( isset( $job['period'] ) ? $job['period'] : '' ); ?></span>
								<h3 class="mt-2 text-lg font-semibold text-navy"><?php echo esc_html( $job['title'] ); ?></h3>
								<p class="text-sm font-medium text-navy/60">
									<?php echo esc_html( isset( $job['company'] ) ? $job['company'] : '' ); ?> &middot; <?php echo esc_html( isset( $job['location'] ) ? $job['location'] : '' ); ?>
								</p>
								<ul class="mt-4 space-y-2 text-sm leading-relaxed text-navy/70">
									<?php foreach ( waqarfolio_lines( isset( $job['points'] ) ? $job['points'] : '' ) as $point ) : ?>
										<li><?php echo esc_html( $point ); ?></li>
									<?php endforeach; ?>
								</ul>
							</div>
						</div>
					</div>
				<?php endforeach; ?>
			</div>
		</div>
	</div>
</section>
