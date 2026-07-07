<?php
/**
 * Contact form: posts to admin-post.php and emails the site owner via
 * wp_mail. Includes a nonce and a honeypot field against spam bots.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function waqarfolio_handle_contact() {
	if ( ! isset( $_POST['waqarfolio_contact_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['waqarfolio_contact_nonce'] ), 'waqarfolio_contact' ) ) {
		wp_safe_redirect( add_query_arg( 'contact', 'error', home_url( '/#contact' ) ) );
		exit;
	}

	// Honeypot: real visitors never fill this hidden field.
	if ( ! empty( $_POST['wf_website'] ) ) {
		wp_safe_redirect( add_query_arg( 'contact', 'sent', home_url( '/#contact' ) ) );
		exit;
	}

	$name    = isset( $_POST['wf_name'] ) ? sanitize_text_field( wp_unslash( $_POST['wf_name'] ) ) : '';
	$email   = isset( $_POST['wf_email'] ) ? sanitize_email( wp_unslash( $_POST['wf_email'] ) ) : '';
	$type    = isset( $_POST['wf_type'] ) ? sanitize_text_field( wp_unslash( $_POST['wf_type'] ) ) : '';
	$message = isset( $_POST['wf_message'] ) ? sanitize_textarea_field( wp_unslash( $_POST['wf_message'] ) ) : '';

	if ( ! $name || ! is_email( $email ) || ! $message ) {
		wp_safe_redirect( add_query_arg( 'contact', 'error', home_url( '/#contact' ) ) );
		exit;
	}

	$to = waqarfolio_get( 'inquiry_email' );
	if ( ! is_email( $to ) ) {
		$to = waqarfolio_get( 'contact_email' );
	}
	$subject = 'New website inquiry from ' . $name;
	$body    = "Name: {$name}\nEmail: {$email}\nProject type: {$type}\n\nMessage:\n{$message}";
	$headers = array( 'Reply-To: ' . $name . ' <' . $email . '>' );

	wp_mail( $to, $subject, $body, $headers );

	wp_safe_redirect( add_query_arg( 'contact', 'sent', home_url( '/#contact' ) ) );
	exit;
}
add_action( 'admin_post_waqarfolio_contact', 'waqarfolio_handle_contact' );
add_action( 'admin_post_nopriv_waqarfolio_contact', 'waqarfolio_handle_contact' );
