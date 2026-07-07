<?php
/**
 * Meta boxes: plain, dependency-free custom fields for each post type.
 * Values are stored as post meta prefixed with "wf_".
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Field definitions per post type.
 * type: text | textarea | select | checkbox
 */
function waqarfolio_meta_fields() {
	return array(
		'wf_service' => array(
			'icon'    => array( 'select', 'Icon', array( 'search', 'code', 'shopping-cart', 'camera', 'workflow', 'target' ) ),
			'summary' => array( 'textarea', 'Short description shown on the card' ),
		),
		'wf_project' => array(
			'url'     => array( 'text', 'Live site URL (https://...)' ),
			'summary' => array( 'textarea', 'Short description shown on the card' ),
			'tags'    => array( 'text', 'Tags, comma separated (e.g. Web Design, SEO)' ),
		),
		'wf_experience' => array(
			'company'  => array( 'text', 'Company name' ),
			'location' => array( 'text', 'Location (e.g. Dubai)' ),
			'period'   => array( 'text', 'Period (e.g. 2021 — Present)' ),
			'points'   => array( 'textarea', 'Achievements, one per line' ),
		),
		'wf_result' => array(
			'campaign'       => array( 'text', 'Campaign label (e.g. Worldwide Meta Ads, Caravan Sales)' ),
			'headline'       => array( 'text', 'Big number (e.g. AED 100,000+)' ),
			'headline_label' => array( 'text', 'Line under the number (e.g. in sales within 3 months)' ),
			'chart_type'     => array( 'select', 'Chart style', array( 'bars', 'line' ) ),
			'chart_label'    => array( 'text', 'Caption under the chart' ),
			'chart_data'     => array( 'textarea', "Chart points, one per line as Label: value (0-100). Example:\nMonth 1: 28" ),
			'points'         => array( 'textarea', 'Bullet points, one per line' ),
		),
		'wf_testimonial' => array(
			'role'  => array( 'text', 'Client role/label (e.g. E-commerce Client, Dubai)' ),
			'quote' => array( 'textarea', 'The testimonial text' ),
		),
		'wf_certification' => array(
			'issuer'   => array( 'text', 'Issuer (e.g. Anthropic)' ),
			'year'     => array( 'text', 'Year (optional)' ),
			'featured' => array( 'checkbox', 'Feature this certification (orange highlight)' ),
		),
		'wf_skill_group' => array(
			'skills' => array( 'textarea', "Skills, one per line as Name: level (0-100). Example:\nTechnical SEO: 95" ),
		),
	);
}

function waqarfolio_add_meta_boxes() {
	foreach ( array_keys( waqarfolio_meta_fields() ) as $post_type ) {
		add_meta_box( 'waqarfolio_fields', 'Details', 'waqarfolio_render_meta_box', $post_type, 'normal', 'high' );
	}
}
add_action( 'add_meta_boxes', 'waqarfolio_add_meta_boxes' );

function waqarfolio_render_meta_box( $post ) {
	$all    = waqarfolio_meta_fields();
	$fields = isset( $all[ $post->post_type ] ) ? $all[ $post->post_type ] : array();
	wp_nonce_field( 'waqarfolio_meta', 'waqarfolio_meta_nonce' );

	echo '<table class="form-table">';
	foreach ( $fields as $key => $def ) {
		$type  = $def[0];
		$label = $def[1];
		$value = get_post_meta( $post->ID, 'wf_' . $key, true );
		$id    = 'wf_field_' . $key;

		echo '<tr><th scope="row"><label for="' . esc_attr( $id ) . '">' . esc_html( ucwords( str_replace( '_', ' ', $key ) ) ) . '</label></th><td>';

		if ( 'textarea' === $type ) {
			echo '<textarea class="large-text" rows="5" id="' . esc_attr( $id ) . '" name="wf_meta[' . esc_attr( $key ) . ']">' . esc_textarea( $value ) . '</textarea>';
		} elseif ( 'select' === $type ) {
			echo '<select id="' . esc_attr( $id ) . '" name="wf_meta[' . esc_attr( $key ) . ']">';
			foreach ( $def[2] as $option ) {
				echo '<option value="' . esc_attr( $option ) . '"' . selected( $value, $option, false ) . '>' . esc_html( $option ) . '</option>';
			}
			echo '</select>';
		} elseif ( 'checkbox' === $type ) {
			echo '<label><input type="checkbox" id="' . esc_attr( $id ) . '" name="wf_meta[' . esc_attr( $key ) . ']" value="1"' . checked( $value, '1', false ) . '> Yes</label>';
		} else {
			echo '<input type="text" class="large-text" id="' . esc_attr( $id ) . '" name="wf_meta[' . esc_attr( $key ) . ']" value="' . esc_attr( $value ) . '">';
		}

		echo '<p class="description">' . nl2br( esc_html( $label ) ) . '</p>';
		echo '</td></tr>';
	}
	echo '</table>';
}

function waqarfolio_save_meta( $post_id ) {
	if ( ! isset( $_POST['waqarfolio_meta_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['waqarfolio_meta_nonce'] ), 'waqarfolio_meta' ) ) {
		return;
	}
	if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
		return;
	}
	if ( ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}

	$post_type = get_post_type( $post_id );
	$all       = waqarfolio_meta_fields();
	if ( ! isset( $all[ $post_type ] ) ) {
		return;
	}

	$input = isset( $_POST['wf_meta'] ) && is_array( $_POST['wf_meta'] ) ? wp_unslash( $_POST['wf_meta'] ) : array();

	foreach ( $all[ $post_type ] as $key => $def ) {
		$raw = isset( $input[ $key ] ) ? $input[ $key ] : '';
		if ( 'textarea' === $def[0] ) {
			$clean = sanitize_textarea_field( $raw );
		} elseif ( 'checkbox' === $def[0] ) {
			$clean = '1' === $raw ? '1' : '';
		} else {
			$clean = sanitize_text_field( $raw );
		}
		update_post_meta( $post_id, 'wf_' . $key, $clean );
	}
}
add_action( 'save_post', 'waqarfolio_save_meta' );
