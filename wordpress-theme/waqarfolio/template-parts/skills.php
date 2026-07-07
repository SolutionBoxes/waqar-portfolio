<?php
/**
 * Skills: grouped animated skill bars. Managed under "Skill Groups";
 * each group's skills parse as "Name: level" lines.
 */

$wf_groups = waqarfolio_items( 'wf_skill_group', 'skills' );
if ( ! $wf_groups ) {
	return;
}
?>
<section id="skills" class="bg-white py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="wf-reveal mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
			<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Skills</span>
			<h2 class="text-3xl font-bold text-navy md:text-4xl lg:text-5xl">Tools and disciplines I work in daily</h2>
		</div>

		<div class="mt-14 grid gap-8 lg:grid-cols-2">
			<?php foreach ( $wf_groups as $group ) : ?>
				<div class="wf-reveal h-full rounded-2xl border border-navy/5 bg-offwhite p-8 shadow-premium">
					<h3 class="text-base font-semibold uppercase tracking-wide text-orange"><?php echo esc_html( $group['title'] ); ?></h3>
					<div class="mt-6 space-y-5">
						<?php foreach ( waqarfolio_pairs( isset( $group['skills'] ) ? $group['skills'] : '' ) as $skill ) : ?>
							<div>
								<div class="mb-2 flex items-center justify-between text-sm">
									<span class="font-medium text-navy"><?php echo esc_html( $skill['label'] ); ?></span>
									<span class="text-navy/50"><?php echo esc_html( $skill['value'] ); ?>%</span>
								</div>
								<div class="h-2 w-full overflow-hidden rounded-full bg-navy/10">
									<div class="wf-bar-h h-full rounded-full bg-gradient-to-r from-orange-300 to-orange" data-width="<?php echo esc_attr( min( 100, max( 0, $skill['value'] ) ) ); ?>" style="width: 0%"></div>
								</div>
							</div>
						<?php endforeach; ?>
					</div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
