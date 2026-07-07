<?php
/**
 * Contact: working form (emails via wp_mail), direct contact links and
 * social icons. Success/error state comes back via the ?contact= query arg.
 */

$wf_status  = isset( $_GET['contact'] ) ? sanitize_key( $_GET['contact'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended
$wf_socials = array(
	'linkedin'  => waqarfolio_get( 'social_linkedin' ),
	'facebook'  => waqarfolio_get( 'social_facebook' ),
	'instagram' => waqarfolio_get( 'social_instagram' ),
);
$wf_types   = array(
	'SEO / AI SEO Project',
	'WordPress / WooCommerce Development',
	'E-commerce & Marketplace Optimization',
	'Social Media & Content',
	'AI Automation & Workflow Systems',
	'Paid Ads Management',
	'Something Else',
);
?>
<section id="contact" class="bg-navy py-24 md:py-32">
	<div class="mx-auto w-full max-w-7xl px-6 md:px-10">
		<div class="grid gap-16 lg:grid-cols-[1fr_1.1fr]">
			<div class="wf-reveal wf-from-left">
				<span class="text-sm font-semibold uppercase tracking-[0.2em] text-orange">Contact</span>
				<h2 class="mt-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">Let&rsquo;s Grow Your Brand Together</h2>
				<p class="mt-6 max-w-md text-base text-white/70">Tell me a bit about your project and I will get back to you within one business day.</p>

				<div class="mt-10 space-y-4">
					<a href="mailto:<?php echo esc_attr( waqarfolio_get( 'contact_email' ) ); ?>" class="flex items-center gap-3 text-white/80 transition-colors hover:text-orange">
						<span class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1 8 6 8-6"/></svg>
						</span>
						<?php echo esc_html( waqarfolio_get( 'contact_email' ) ); ?>
					</a>
					<a href="tel:<?php echo esc_attr( preg_replace( '/\s+/', '', waqarfolio_get( 'contact_phone' ) ) ); ?>" class="flex items-center gap-3 text-white/80 transition-colors hover:text-orange">
						<span class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/></svg>
						</span>
						<?php echo esc_html( waqarfolio_get( 'contact_phone' ) ); ?>
					</a>
					<a href="<?php echo esc_url( waqarfolio_get( 'company_url' ) ); ?>" target="_blank" rel="noreferrer" class="flex items-center gap-3 text-white/80 transition-colors hover:text-orange">
						<span class="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5" aria-hidden="true"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0 0c2.5-2.2 4-5.5 4-9s-1.5-6.8-4-9c-2.5 2.2-4 5.5-4 9s1.5 6.8 4 9ZM3.5 9h17M3.5 15h17"/></svg>
						</span>
						<?php echo esc_html( wp_parse_url( waqarfolio_get( 'company_url' ), PHP_URL_HOST ) ); ?>
					</a>

					<div class="flex gap-3 pt-4">
						<?php foreach ( $wf_socials as $network => $url ) : ?>
							<?php if ( $url ) : ?>
								<a href="<?php echo esc_url( $url ); ?>" target="_blank" rel="noreferrer" aria-label="<?php echo esc_attr( ucfirst( $network ) ); ?>" class="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white/80 transition-all hover:scale-110 hover:bg-orange hover:text-white">
									<?php waqarfolio_social_icon( $network ); ?>
								</a>
							<?php endif; ?>
						<?php endforeach; ?>
					</div>
				</div>
			</div>

			<div class="wf-reveal wf-from-right">
				<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="rounded-2xl bg-white p-8 shadow-premium-lg sm:p-10">
					<input type="hidden" name="action" value="waqarfolio_contact">
					<?php wp_nonce_field( 'waqarfolio_contact', 'waqarfolio_contact_nonce' ); ?>
					<input type="text" name="wf_website" value="" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">

					<?php if ( 'sent' === $wf_status ) : ?>
						<p class="mb-5 rounded-lg bg-green-50 px-4 py-3 text-sm font-medium text-green-700">Thanks, your message is on its way. I will reply within one business day.</p>
					<?php elseif ( 'error' === $wf_status ) : ?>
						<p class="mb-5 rounded-lg bg-red-50 px-4 py-3 text-sm font-medium text-red-700">Something went wrong. Please check the fields and try again, or email me directly.</p>
					<?php endif; ?>

					<div class="grid gap-5 sm:grid-cols-2">
						<div>
							<label for="wf_name" class="mb-1.5 block text-sm font-medium text-navy">Name</label>
							<input id="wf_name" name="wf_name" type="text" required placeholder="Your name" class="w-full rounded-lg border border-navy/15 px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange">
						</div>
						<div>
							<label for="wf_email" class="mb-1.5 block text-sm font-medium text-navy">Email</label>
							<input id="wf_email" name="wf_email" type="email" required placeholder="you@company.com" class="w-full rounded-lg border border-navy/15 px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange">
						</div>
						<div class="sm:col-span-2">
							<label for="wf_type" class="mb-1.5 block text-sm font-medium text-navy">Project Type</label>
							<select id="wf_type" name="wf_type" required class="w-full rounded-lg border border-navy/15 bg-white px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange">
								<option value="" disabled selected>Select a project type</option>
								<?php foreach ( $wf_types as $type ) : ?>
									<option value="<?php echo esc_attr( $type ); ?>"><?php echo esc_html( $type ); ?></option>
								<?php endforeach; ?>
							</select>
						</div>
						<div class="sm:col-span-2">
							<label for="wf_message" class="mb-1.5 block text-sm font-medium text-navy">Message</label>
							<textarea id="wf_message" name="wf_message" required rows="4" placeholder="Tell me about your project" class="w-full resize-none rounded-lg border border-navy/15 px-4 py-2.5 text-sm text-navy outline-none transition-colors focus:border-orange"></textarea>
						</div>
					</div>

					<button type="submit" class="mt-6 inline-flex w-full items-center justify-center rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-[1.02] active:scale-95">
						Send Message
					</button>
				</form>
			</div>
		</div>
	</div>
</section>
