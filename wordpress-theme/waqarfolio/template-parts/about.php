<?php
/**
 * About: three paragraphs plus location/languages/current-role cards.
 */
?>
<section id="about" class="bg-offwhite py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">About Me</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl"><?php echo esc_html( waqarfolio_get( 'about_heading' ) ); ?></h2>
		</div>

		<div class="mt-14 grid gap-12 lg:grid-cols-2 lg:items-start">
			<div class="wf-reveal wf-from-left space-y-5 text-base leading-relaxed text-navy/80 md:text-lg">
				<p><?php echo esc_html( waqarfolio_get( 'about_p1' ) ); ?></p>
				<p><?php echo esc_html( waqarfolio_get( 'about_p2' ) ); ?></p>
				<p><?php echo esc_html( waqarfolio_get( 'about_p3' ) ); ?></p>
			</div>

			<div class="wf-reveal wf-from-right grid gap-6 sm:grid-cols-2">
				<div class="rounded-2xl bg-white p-6 shadow-premium">
					<h3 class="text-sm font-semibold uppercase tracking-wide text-orange">Based In</h3>
					<p class="mt-2 text-lg font-semibold text-navy"><?php echo esc_html( waqarfolio_get( 'about_location' ) ); ?></p>
				</div>
				<div class="rounded-2xl bg-white p-6 shadow-premium">
					<h3 class="text-sm font-semibold uppercase tracking-wide text-orange">Languages</h3>
					<p class="mt-2 text-lg font-semibold text-navy"><?php echo esc_html( waqarfolio_get( 'about_languages' ) ); ?></p>
				</div>
				<div class="rounded-2xl bg-white p-6 shadow-premium sm:col-span-2">
					<h3 class="text-sm font-semibold uppercase tracking-wide text-orange">Currently</h3>
					<p class="mt-2 text-lg font-semibold text-navy"><?php echo esc_html( waqarfolio_get( 'about_current' ) ); ?></p>
					<p class="mt-1 text-sm text-navy/60"><?php echo esc_html( waqarfolio_get( 'about_current_note' ) ); ?></p>
				</div>
			</div>
		</div>
	</div>
</section>
