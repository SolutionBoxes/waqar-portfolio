<?php
/**
 * SEO: meta description, Open Graph/Twitter tags and JSON-LD structured data
 * (Person + Organization), driven by Customizer values.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function waqarfolio_head_seo() {
	$description = waqarfolio_get( 'seo_description' );
	$title       = wp_get_document_title();
	$url         = home_url( '/' );
	$photo       = waqarfolio_get( 'hero_photo' );

	echo '<meta name="description" content="' . esc_attr( $description ) . '">' . "\n";
	echo '<link rel="canonical" href="' . esc_url( $url ) . '">' . "\n";
	echo '<meta property="og:type" content="website">' . "\n";
	echo '<meta property="og:title" content="' . esc_attr( $title ) . '">' . "\n";
	echo '<meta property="og:description" content="' . esc_attr( $description ) . '">' . "\n";
	echo '<meta property="og:url" content="' . esc_url( $url ) . '">' . "\n";
	if ( $photo ) {
		echo '<meta property="og:image" content="' . esc_url( $photo ) . '">' . "\n";
	}
	echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
	echo '<meta name="twitter:title" content="' . esc_attr( $title ) . '">' . "\n";
	echo '<meta name="twitter:description" content="' . esc_attr( $description ) . '">' . "\n";

	$person = array(
		'@context'  => 'https://schema.org',
		'@type'     => 'Person',
		'name'      => 'Waqar Ali',
		'url'       => $url,
		'jobTitle'  => 'AI-Powered SEO & Digital Marketing Expert',
		'email'     => waqarfolio_get( 'contact_email' ),
		'telephone' => preg_replace( '/\s+/', '', waqarfolio_get( 'contact_phone' ) ),
		'worksFor'  => array(
			'@type' => 'Organization',
			'name'  => waqarfolio_get( 'company_name' ),
			'url'   => waqarfolio_get( 'company_url' ),
		),
		'address'   => array(
			'@type'           => 'PostalAddress',
			'addressLocality' => 'Dubai',
			'addressCountry'  => 'AE',
		),
		'sameAs'    => array_values(
			array_filter(
				array(
					waqarfolio_get( 'social_linkedin' ),
					waqarfolio_get( 'social_facebook' ),
					waqarfolio_get( 'social_instagram' ),
				)
			)
		),
		'knowsAbout' => array( 'SEO', 'Technical SEO', 'Entity SEO', 'Topical Authority', 'AEO', 'GEO', 'AI Automation', 'WordPress Development', 'E-commerce Optimization' ),
	);

	$organization = array(
		'@context' => 'https://schema.org',
		'@type'    => 'Organization',
		'name'     => waqarfolio_get( 'company_name' ),
		'url'      => waqarfolio_get( 'company_url' ),
		'founder'  => array(
			'@type' => 'Person',
			'name'  => 'Waqar Ali',
		),
		'address'  => array(
			'@type'           => 'PostalAddress',
			'addressLocality' => 'Dubai',
			'addressCountry'  => 'AE',
		),
	);

	echo '<script type="application/ld+json">' . wp_json_encode( $person ) . '</script>' . "\n";
	echo '<script type="application/ld+json">' . wp_json_encode( $organization ) . '</script>' . "\n";
}
add_action( 'wp_head', 'waqarfolio_head_seo', 5 );
