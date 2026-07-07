<?php
/**
 * Footer: brand, socials, quick links, contact links, copyright.
 * Also renders the floating WhatsApp button.
 */

$wf_socials = array(
	'linkedin'  => waqarfolio_get( 'social_linkedin' ),
	'facebook'  => waqarfolio_get( 'social_facebook' ),
	'instagram' => waqarfolio_get( 'social_instagram' ),
);
?>
<footer class="border-t border-navy/10 bg-navy text-white">
	<div class="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-14 md:px-10">
		<div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
			<div class="max-w-sm">
				<span class="font-display text-xl font-bold">Waqar<span class="text-orange">.</span></span>
				<p class="mt-3 text-sm text-white/60"><?php echo esc_html( waqarfolio_get( 'footer_tagline' ) ); ?></p>
				<div class="mt-5 flex gap-3">
					<?php foreach ( $wf_socials as $network => $url ) : ?>
						<?php if ( $url ) : ?>
							<a href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noreferrer" aria-label="<?php echo esc_attr( ucfirst( $network ) ); ?>" class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-orange hover:text-white">
								<?php waqarfolio_social_icon( $network ); ?>
							</a>
						<?php endif; ?>
					<?php endforeach; ?>
				</div>
			</div>

			<div class="flex flex-wrap gap-10">
				<div>
					<h3 class="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">Quick Links</h3>
					<ul class="flex flex-col gap-2">
						<?php foreach ( waqarfolio_nav_links() as $anchor => $label ) : ?>
							<li><a href="<?php echo esc_attr( $anchor ); ?>" class="text-sm text-white/70 transition-colors hover:text-orange"><?php echo esc_html( $label ); ?></a></li>
						<?php endforeach; ?>
					</ul>
				</div>
				<div>
					<h3 class="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">Connect</h3>
					<ul class="flex flex-col gap-2">
						<li><a href="mailto:<?php echo esc_attr( waqarfolio_get( 'contact_email' ) ); ?>" class="text-sm text-white/70 transition-colors hover:text-orange"><?php echo esc_html( waqarfolio_get( 'contact_email' ) ); ?></a></li>
						<li><a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', waqarfolio_get( 'contact_phone' ) ) ); ?>" class="text-sm text-white/70 transition-colors hover:text-orange"><?php echo esc_html( waqarfolio_get( 'contact_phone' ) ); ?></a></li>
						<li><a href="<?php echo esc_url( waqarfolio_get( 'company_url' ) ); ?>" target="_blank" rel="noreferrer" class="text-sm text-white/70 transition-colors hover:text-orange"><?php echo esc_html( wp_parse_url( waqarfolio_get( 'company_url' ), PHP_URL_HOST ) ); ?></a></li>
					</ul>
				</div>
			</div>
		</div>

		<div class="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
			<p>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> Waqar Ali. All rights reserved.</p>
			<p><?php echo esc_html( waqarfolio_get( 'company_name' ) ); ?> — Dubai, United Arab Emirates</p>
		</div>
	</div>
</footer>

<?php $wf_whatsapp = preg_replace( '/[^0-9]/', '', waqarfolio_get( 'contact_whatsapp' ) ); ?>
<?php if ( $wf_whatsapp ) : ?>
	<a href="https://wa.me/<?php echo esc_attr( $wf_whatsapp ); ?>" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" class="group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-premium-lg">
		<span class="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-[#25D366]"></span>
		<svg viewBox="0 0 24 24" fill="currentColor" class="relative h-7 w-7 text-white" aria-hidden="true">
			<path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.472-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
			<path d="M12.001 2C6.478 2 2 6.478 2 12c0 1.85.5 3.635 1.446 5.201L2 22l4.938-1.412A9.958 9.958 0 0 0 12.001 22C17.523 22 22 17.523 22 12S17.523 2 12.001 2zm0 18.2a8.14 8.14 0 0 1-4.15-1.135l-.298-.177-3.005.86.842-2.98-.194-.307A8.146 8.146 0 0 1 3.8 12c0-4.522 3.678-8.2 8.201-8.2 4.522 0 8.2 3.678 8.2 8.2 0 4.523-3.678 8.2-8.2 8.2z"/>
		</svg>
	</a>
<?php endif; ?>

<?php wp_footer(); ?>
</body>
</html>
