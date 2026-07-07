<?php
/**
 * Projects: portfolio grid with hover overlay. Managed under "Projects".
 * Set a Featured Image on a project to show a real screenshot; otherwise a
 * branded monogram tile renders.
 */

$wf_projects = waqarfolio_items( 'wf_project', 'projects' );
if ( ! $wf_projects ) {
	return;
}
?>
<section id="projects" class="bg-white py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Featured Projects</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">Sites built to rank and to sell</h2>
			<p class="text-base text-navy/70 md:text-lg">A sample of live builds spanning e-commerce, corporate and marketplace projects.</p>
		</div>

		<div class="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
			<?php foreach ( $wf_projects as $project ) : ?>
				<?php
				$wf_url  = isset( $project['url'] ) ? $project['url'] : '#';
				$wf_tags = array_filter( array_map( 'trim', explode( ',', isset( $project['tags'] ) ? $project['tags'] : '' ) ) );
				$wf_shot = ! empty( $project['thumbnail'] ) ? $project['thumbnail'] : '';
				?>
				<a href="<?php echo esc_url( $wf_url ); ?>" target="_blank" rel="noreferrer" class="wf-reveal group block h-full overflow-hidden rounded-2xl border border-navy/5 shadow-premium transition-shadow hover:shadow-premium-lg">
					<div class="relative h-48 overflow-hidden bg-gradient-to-br from-navy to-navy-600">
						<?php if ( $wf_shot ) : ?>
							<img src="<?php echo esc_url( $wf_shot ); ?>" alt="<?php echo esc_attr( $project['title'] ); ?> website screenshot" class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110" loading="lazy">
						<?php else : ?>
							<div class="flex h-full w-full items-center justify-center transition-transform duration-500 group-hover:scale-110">
								<span class="font-display text-3xl font-bold text-white/90"><?php echo esc_html( explode( '.', $project['title'] )[0] ); ?></span>
							</div>
						<?php endif; ?>
						<div class="absolute inset-0 flex items-end bg-navy/0 p-6 opacity-0 transition-all duration-300 group-hover:bg-navy/70 group-hover:opacity-100">
							<span class="inline-flex items-center gap-2 text-sm font-semibold text-white">View Site <span aria-hidden="true">&#8599;</span></span>
						</div>
					</div>

					<div class="bg-offwhite p-6">
						<h3 class="text-lg font-semibold text-navy"><?php echo esc_html( $project['title'] ); ?></h3>
						<p class="mt-2 text-sm leading-relaxed text-navy/70"><?php echo esc_html( isset( $project['summary'] ) ? $project['summary'] : '' ); ?></p>
						<?php if ( $wf_tags ) : ?>
							<div class="mt-4 flex flex-wrap gap-2">
								<?php foreach ( $wf_tags as $tag ) : ?>
									<span class="rounded-full bg-white px-3 py-1 text-xs font-medium text-navy/60"><?php echo esc_html( $tag ); ?></span>
								<?php endforeach; ?>
							</div>
						<?php endif; ?>
					</div>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>
