<?php
/**
 * Testimonials: 5-star review cards. Managed under "Testimonials".
 */

$wf_testimonials = waqarfolio_items( 'wf_testimonial', 'testimonials' );
if ( ! $wf_testimonials ) {
	return;
}
?>
<section class="bg-white py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Testimonials</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">What clients say</h2>
		</div>

		<div class="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			<?php foreach ( $wf_testimonials as $t ) : ?>
				<figure class="wf-reveal flex h-full flex-col justify-between rounded-2xl border border-navy/5 bg-offwhite p-8 shadow-premium">
					<div>
						<div class="flex gap-1 text-orange" aria-label="5 out of 5 stars">
							<?php for ( $s = 0; $s < 5; $s++ ) : ?>
								<svg viewBox="0 0 20 20" fill="currentColor" class="h-4 w-4" aria-hidden="true"><path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.28 3.95a1 1 0 0 0 .95.69h4.16c.97 0 1.37 1.24.59 1.81l-3.37 2.45a1 1 0 0 0-.36 1.12l1.28 3.95c.3.92-.75 1.69-1.54 1.12l-3.36-2.44a1 1 0 0 0-1.18 0l-3.36 2.44c-.79.57-1.84-.2-1.54-1.12l1.28-3.95a1 1 0 0 0-.36-1.12L2.05 9.38c-.78-.57-.38-1.81.6-1.81H6.8a1 1 0 0 0 .95-.69l1.29-3.95Z"/></svg>
							<?php endfor; ?>
						</div>
						<blockquote class="mt-4 text-sm leading-relaxed text-navy/80">&ldquo;<?php echo esc_html( isset( $t['quote'] ) ? $t['quote'] : '' ); ?>&rdquo;</blockquote>
					</div>
					<figcaption class="mt-6 flex items-center gap-3 border-t border-navy/10 pt-5">
						<div class="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-white"><?php echo esc_html( mb_substr( $t['title'], 0, 1 ) ); ?></div>
						<div>
							<p class="text-sm font-semibold text-navy"><?php echo esc_html( $t['title'] ); ?></p>
							<p class="text-xs text-navy/50"><?php echo esc_html( isset( $t['role'] ) ? $t['role'] : '' ); ?></p>
						</div>
					</figcaption>
				</figure>
			<?php endforeach; ?>
		</div>
	</div>
</section>
