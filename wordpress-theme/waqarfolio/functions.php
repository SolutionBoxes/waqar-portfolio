<?php
/**
 * Waqarfolio theme bootstrap.
 *
 * Content model:
 * - Singleton content (hero, about, stats, contact, socials) lives in the
 *   Customizer: Appearance > Customize.
 * - Repeatable content (services, projects, experience, results, testimonials,
 *   certifications, skill groups) lives in custom post types with meta boxes.
 * - Every field ships with defaults so the site renders complete right after
 *   theme activation, before anything is edited.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'WAQARFOLIO_VERSION', '1.0.0' );

require_once get_template_directory() . '/inc/defaults.php';
require_once get_template_directory() . '/inc/post-types.php';
require_once get_template_directory() . '/inc/meta-boxes.php';
require_once get_template_directory() . '/inc/customizer.php';
require_once get_template_directory() . '/inc/schema.php';
require_once get_template_directory() . '/inc/contact-form.php';

/**
 * Theme supports.
 */
function waqarfolio_setup() {
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'custom-logo' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
}
add_action( 'after_setup_theme', 'waqarfolio_setup' );

/**
 * Front-end styles and scripts.
 */
function waqarfolio_assets() {
	wp_enqueue_style(
		'waqarfolio-fonts',
		'https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap',
		array(),
		null
	);
	wp_enqueue_style(
		'waqarfolio-main',
		get_template_directory_uri() . '/assets/css/main.css',
		array(),
		WAQARFOLIO_VERSION
	);
	wp_enqueue_script(
		'waqarfolio-main',
		get_template_directory_uri() . '/assets/js/main.js',
		array(),
		WAQARFOLIO_VERSION,
		true
	);
}
add_action( 'wp_enqueue_scripts', 'waqarfolio_assets' );

/**
 * Section anchors for both navigations.
 */
function waqarfolio_nav_links() {
	return array(
		'#about'          => 'About',
		'#experience'     => 'Experience',
		'#projects'       => 'Projects',
		'#results'        => 'Results',
		'#services'       => 'Services',
		'#skills'         => 'Skills',
		'#certifications' => 'Certifications',
		'#contact'        => 'Contact',
	);
}

/**
 * Inline SVG brand icons for social links.
 */
function waqarfolio_social_icon( $network, $classes = 'h-5 w-5' ) {
	$paths = array(
		'linkedin'  => 'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z',
		'facebook'  => 'M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05v-2.66c0-3.03 1.79-4.7 4.53-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.09 24 18.1 24 12.07Z',
		'instagram' => 'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm7.85-10.4a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z',
	);
	if ( ! isset( $paths[ $network ] ) ) {
		return;
	}
	echo '<svg viewBox="0 0 24 24" fill="currentColor" class="' . esc_attr( $classes ) . '" aria-hidden="true"><path d="' . $paths[ $network ] . '"/></svg>'; // phpcs:ignore WordPress.Security.EscapeOutput
}

/**
 * Read a customizer value with its shipped default.
 */
function waqarfolio_get( $key ) {
	$defaults = waqarfolio_defaults();
	return get_theme_mod( $key, isset( $defaults[ $key ] ) ? $defaults[ $key ] : '' );
}

/**
 * Split a textarea value into trimmed, non-empty lines.
 */
function waqarfolio_lines( $value ) {
	$lines = preg_split( '/\r\n|\r|\n/', (string) $value );
	return array_values( array_filter( array_map( 'trim', $lines ) ) );
}

/**
 * Parse "Label: 42" textarea lines into label/value pairs for charts and stats.
 */
function waqarfolio_pairs( $value ) {
	$pairs = array();
	foreach ( waqarfolio_lines( $value ) as $line ) {
		$parts = array_map( 'trim', explode( ':', $line, 2 ) );
		if ( 2 === count( $parts ) && '' !== $parts[0] ) {
			$pairs[] = array(
				'label' => $parts[0],
				'value' => (float) preg_replace( '/[^0-9.\-]/', '', $parts[1] ),
			);
		}
	}
	return $pairs;
}

/**
 * Fetch posts of a theme CPT in menu order; fall back to shipped defaults
 * (inc/defaults.php) while the type has no published posts yet.
 */
function waqarfolio_items( $post_type, $fallback_key ) {
	$query = new WP_Query(
		array(
			'post_type'      => $post_type,
			'posts_per_page' => -1,
			'orderby'        => array( 'menu_order' => 'ASC', 'date' => 'ASC' ),
			'no_found_rows'  => true,
		)
	);

	if ( ! $query->have_posts() ) {
		$defaults = waqarfolio_content_defaults();
		return isset( $defaults[ $fallback_key ] ) ? $defaults[ $fallback_key ] : array();
	}

	$items = array();
	foreach ( $query->posts as $post ) {
		$meta = array();
		foreach ( get_post_meta( $post->ID ) as $key => $values ) {
			if ( 0 === strpos( $key, 'wf_' ) ) {
				$meta[ substr( $key, 3 ) ] = maybe_unserialize( $values[0] );
			}
		}
		$meta['title']     = get_the_title( $post );
		$meta['content']   = apply_filters( 'the_content', $post->post_content );
		$meta['thumbnail'] = get_the_post_thumbnail_url( $post, 'large' );
		$items[]           = $meta;
	}
	return $items;
}
