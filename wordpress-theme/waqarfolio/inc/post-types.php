<?php
/**
 * Custom post types for every repeatable content block. All are admin-only
 * (no public single pages) since the site is a one-page portfolio.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function waqarfolio_register_post_types() {
	$types = array(
		'wf_service'       => array( 'Services', 'Service', 'dashicons-hammer' ),
		'wf_project'       => array( 'Projects', 'Project', 'dashicons-portfolio' ),
		'wf_experience'    => array( 'Experience', 'Experience Entry', 'dashicons-businessman' ),
		'wf_result'        => array( 'Client Results', 'Client Result', 'dashicons-chart-bar' ),
		'wf_testimonial'   => array( 'Testimonials', 'Testimonial', 'dashicons-format-quote' ),
		'wf_certification' => array( 'Certifications', 'Certification', 'dashicons-awards' ),
		'wf_skill_group'   => array( 'Skill Groups', 'Skill Group', 'dashicons-chart-line' ),
	);

	foreach ( $types as $slug => $labels ) {
		register_post_type(
			$slug,
			array(
				'labels'       => array(
					'name'          => $labels[0],
					'singular_name' => $labels[1],
					'add_new_item'  => 'Add New ' . $labels[1],
					'edit_item'     => 'Edit ' . $labels[1],
				),
				'public'       => false,
				'show_ui'      => true,
				'show_in_menu' => true,
				'menu_icon'    => $labels[2],
				'supports'     => 'wf_project' === $slug
					? array( 'title', 'page-attributes', 'thumbnail' )
					: array( 'title', 'page-attributes' ),
				'hierarchical' => false,
			)
		);
	}
}
add_action( 'init', 'waqarfolio_register_post_types' );

/**
 * Order hint: "Order" box (page-attributes) controls display order, low first.
 */
function waqarfolio_admin_order_notice() {
	$screen = get_current_screen();
	if ( $screen && 0 === strpos( (string) $screen->post_type, 'wf_' ) && 'edit' === $screen->base ) {
		echo '<div class="notice notice-info"><p>Items display on the site in the "Order" value set on each entry (lowest first), then by date.</p></div>';
	}
}
add_action( 'admin_notices', 'waqarfolio_admin_order_notice' );
