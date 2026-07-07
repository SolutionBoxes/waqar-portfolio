<?php
/**
 * Hero: staggered entrance, animated orbit rings around the headshot,
 * trust badges. All texts come from the Customizer.
 */

$wf_photo  = waqarfolio_get( 'hero_photo' );
$wf_badges = waqarfolio_lines( waqarfolio_get( 'hero_badges' ) );
?>
<section id="hero" class="relative overflow-hidden bg-white pt-36 pb-20 md:pt-44 md:pb-28">
	<div class="bg-grid pointer-events-none absolute inset-0"></div>

	<div class="relative mx-auto grid w-full max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
		<div>
			<span class="wf-stagger inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-orange">
				<?php echo esc_html( waqarfolio_get( 'hero_badge' ) ); ?>
			</span>

			<h1 class="wf-stagger mt-6 text-4xl font-bold leading-[1.1] text-navy sm:text-5xl lg:text-6xl">
				<?php echo esc_html( waqarfolio_get( 'hero_heading_start' ) ); ?>
				<span class="text-gradient-orange animate-gradient-shift"><?php echo esc_html( waqarfolio_get( 'hero_heading_accent' ) ); ?></span>
				<?php echo esc_html( waqarfolio_get( 'hero_heading_end' ) ); ?>
			</h1>

			<p class="wf-stagger mt-6 max-w-xl text-lg text-navy/70"><?php echo esc_html( waqarfolio_get( 'hero_tagline' ) ); ?></p>
			<p class="wf-stagger mt-4 max-w-xl text-base text-navy/60"><?php echo esc_html( waqarfolio_get( 'hero_intro' ) ); ?></p>

			<div class="wf-stagger mt-10 flex flex-wrap gap-4">
				<a href="#projects" class="inline-flex items-center justify-center rounded-full border-2 border-navy px-7 py-3.5 text-sm font-semibold text-navy transition-all hover:bg-navy hover:text-white active:scale-95">
					<?php echo esc_html( waqarfolio_get( 'hero_cta_secondary' ) ); ?>
				</a>
				<a href="#contact" class="inline-flex items-center justify-center rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105 active:scale-95">
					<?php echo esc_html( waqarfolio_get( 'hero_cta_primary' ) ); ?>
				</a>
			</div>

			<?php if ( $wf_badges ) : ?>
				<div class="wf-stagger mt-12 flex flex-wrap gap-3">
					<?php foreach ( $wf_badges as $badge ) : ?>
						<span class="inline-flex items-center gap-2 rounded-full bg-offwhite px-4 py-2 text-xs font-medium text-navy/70">
							<span class="h-1.5 w-1.5 rounded-full bg-orange"></span>
							<?php echo esc_html( $badge ); ?>
						</span>
					<?php endforeach; ?>
				</div>
			<?php endif; ?>
		</div>

		<div class="wf-stagger relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96">
			<span class="absolute inset-0 animate-orbit rounded-full border border-dashed border-orange/40"></span>
			<span class="absolute inset-6 animate-orbit-reverse rounded-full border border-dashed border-navy/15"></span>
			<span class="absolute -inset-4 rounded-full bg-orange/20 blur-3xl"></span>

			<?php if ( $wf_photo ) : ?>
				<img src="<?php echo esc_url( $wf_photo ); ?>" alt="Waqar Ali, AI-powered SEO and digital marketing expert in Dubai" class="relative h-56 w-56 rounded-full object-cover shadow-premium-lg ring-4 ring-white sm:h-64 sm:w-64 lg:h-72 lg:w-72" width="288" height="288">
			<?php else : ?>
				<div class="relative flex h-56 w-56 items-center justify-center rounded-full bg-gradient-to-br from-navy to-navy-600 shadow-premium-lg ring-4 ring-white sm:h-64 sm:w-64 lg:h-72 lg:w-72">
					<span class="font-display text-6xl font-bold text-white">WA</span>
				</div>
			<?php endif; ?>

			<span class="absolute -bottom-2 right-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-navy shadow-premium sm:right-4">
				<?php echo esc_html( waqarfolio_get( 'hero_location_pill' ) ); ?>
			</span>
		</div>
	</div>
</section>
