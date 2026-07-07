<?php
/**
 * Header: fixed navbar that gains a background on scroll, desktop links at
 * lg and up, animated slide-in menu below that.
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-white font-body text-navy antialiased' ); ?> id="top">
<?php wp_body_open(); ?>

<header id="wf-navbar" class="fixed inset-x-0 top-0 z-50 py-5 transition-all duration-300">
	<nav class="mx-auto flex w-full max-w-7xl items-center justify-between px-6 md:px-10">
		<a href="#top" class="font-display text-lg font-bold tracking-tight text-navy">
			Waqar<span class="text-orange">.</span>
		</a>

		<ul class="hidden items-center gap-6 lg:flex xl:gap-8">
			<?php foreach ( waqarfolio_nav_links() as $anchor => $label ) : ?>
				<li>
					<a href="<?php echo esc_attr( $anchor ); ?>" class="link-underline whitespace-nowrap text-sm font-medium text-navy/80 transition-colors hover:text-navy">
						<?php echo esc_html( $label ); ?>
					</a>
				</li>
			<?php endforeach; ?>
		</ul>

		<a href="#contact" class="hidden items-center whitespace-nowrap rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white shadow-premium transition-transform hover:scale-105 active:scale-95 lg:inline-flex">
			Let&rsquo;s Talk
		</a>

		<button type="button" id="wf-menu-toggle" aria-label="Toggle navigation menu" aria-expanded="false" class="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-navy/10 lg:hidden">
			<span class="wf-burger-line h-0.5 w-5 bg-navy transition-transform"></span>
			<span class="wf-burger-line h-0.5 w-5 bg-navy transition-opacity"></span>
			<span class="wf-burger-line h-0.5 w-5 bg-navy transition-transform"></span>
		</button>
	</nav>

	<div id="wf-mobile-overlay" class="pointer-events-none fixed inset-0 z-40 bg-navy/40 opacity-0 transition-opacity duration-300 lg:hidden">
		<div id="wf-mobile-menu" class="ml-auto flex h-full w-4/5 max-w-xs translate-x-full flex-col gap-2 bg-white p-8 pt-24 shadow-premium-lg transition-transform duration-300">
			<?php foreach ( waqarfolio_nav_links() as $anchor => $label ) : ?>
				<a href="<?php echo esc_attr( $anchor ); ?>" class="wf-mobile-link rounded-lg px-3 py-3 text-base font-medium text-navy hover:bg-offwhite">
					<?php echo esc_html( $label ); ?>
				</a>
			<?php endforeach; ?>
			<a href="#contact" class="wf-mobile-link mt-4 inline-flex items-center justify-center rounded-full bg-orange px-5 py-3 text-sm font-semibold text-white">
				Let&rsquo;s Talk
			</a>
		</div>
	</div>
</header>
