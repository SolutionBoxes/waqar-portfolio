<?php
/**
 * Certifications & education card grid. Managed under "Certifications".
 */

$wf_certs = waqarfolio_items( 'wf_certification', 'certifications' );
if ( ! $wf_certs ) {
	return;
}
?>
<section id="certifications" class="bg-offwhite py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Certifications &amp; Education</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">Credentials behind the results</h2>
		</div>

		<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			<?php foreach ( $wf_certs as $cert ) : ?>
				<?php $wf_featured = ! empty( $cert['featured'] ); ?>
				<div class="wf-reveal h-full rounded-2xl p-6 shadow-premium transition-transform duration-300 hover:-translate-y-1.5 <?php echo $wf_featured ? 'border-2 border-orange bg-orange/5' : 'border border-navy/5 bg-white'; ?>">
					<?php if ( $wf_featured ) : ?>
						<span class="mb-3 inline-flex items-center rounded-full bg-orange px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">Featured</span>
					<?php endif; ?>
					<div class="flex h-10 w-10 items-center justify-center rounded-full bg-navy text-white">
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true">
							<path d="M12 15a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM8.5 13 7 21l5-2.5L17 21l-1.5-8"/>
						</svg>
					</div>
					<h3 class="mt-4 text-sm font-semibold leading-snug text-navy"><?php echo esc_html( $cert['title'] ); ?></h3>
					<p class="mt-1 text-xs text-navy/60"><?php echo esc_html( isset( $cert['issuer'] ) ? $cert['issuer'] : '' ); ?></p>
					<?php if ( ! empty( $cert['year'] ) ) : ?>
						<p class="mt-1 text-xs text-navy/40"><?php echo esc_html( $cert['year'] ); ?></p>
					<?php endif; ?>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
