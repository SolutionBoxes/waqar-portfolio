<?php
/**
 * Required fallback template. The whole site is the one-page front page,
 * so everything routes through it.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

get_template_part( 'template-parts/hero' );
get_template_part( 'template-parts/about' );
get_template_part( 'template-parts/stats' );
get_template_part( 'template-parts/services' );
get_template_part( 'template-parts/experience' );
get_template_part( 'template-parts/projects' );
get_template_part( 'template-parts/results' );
get_template_part( 'template-parts/skills' );
get_template_part( 'template-parts/certifications' );
get_template_part( 'template-parts/testimonials' );
get_template_part( 'template-parts/contact' );

get_footer();
