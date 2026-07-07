<?php
/**
 * Customizer: Appearance > Customize > "Site Content".
 * Every singleton text on the site is editable here with live preview.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function waqarfolio_customize_register( $wp_customize ) {
	$defaults = waqarfolio_defaults();

	$wp_customize->add_panel(
		'waqarfolio_content',
		array(
			'title'    => 'Site Content',
			'priority' => 10,
		)
	);

	$sections = array(
		'hero'    => array(
			'title'  => 'Hero',
			'fields' => array(
				'hero_badge'          => array( 'text', 'Top badge text' ),
				'hero_heading_start'  => array( 'text', 'Heading, first part' ),
				'hero_heading_accent' => array( 'text', 'Heading, orange highlighted part' ),
				'hero_heading_end'    => array( 'text', 'Heading, last part' ),
				'hero_tagline'        => array( 'textarea', 'Subheadline / tagline' ),
				'hero_intro'          => array( 'textarea', 'Intro paragraph' ),
				'hero_cta_primary'    => array( 'text', 'Orange button label' ),
				'hero_cta_secondary'  => array( 'text', 'Outline button label' ),
				'hero_badges'         => array( 'textarea', 'Trust badges, one per line' ),
				'hero_location_pill'  => array( 'text', 'Location pill on the photo' ),
				'hero_photo'          => array( 'image', 'Headshot photo (square works best)' ),
			),
		),
		'about'   => array(
			'title'  => 'About',
			'fields' => array(
				'about_heading'      => array( 'text', 'Section heading' ),
				'about_p1'           => array( 'textarea', 'Paragraph 1' ),
				'about_p2'           => array( 'textarea', 'Paragraph 2' ),
				'about_p3'           => array( 'textarea', 'Paragraph 3' ),
				'about_location'     => array( 'text', 'Based in' ),
				'about_languages'    => array( 'text', 'Languages' ),
				'about_current'      => array( 'text', 'Current role card title' ),
				'about_current_note' => array( 'text', 'Current role card note' ),
			),
		),
		'stats'   => array(
			'title'  => 'Stats Bar',
			'fields' => array(
				'stats_lines' => array( 'textarea', "One stat per line as Label: number: suffix: prefix (suffix and prefix optional).\nExamples — Years Experience: 6: +  |  Client Sales Generated: 100000: +: AED" ),
			),
		),
		'contact' => array(
			'title'  => 'Contact & Social',
			'fields' => array(
				'inquiry_email'    => array( 'text', 'Inbox that receives contact form messages' ),
				'contact_email'    => array( 'text', 'Email address shown publicly on the site' ),
				'contact_phone'    => array( 'text', 'Phone (display format)' ),
				'contact_whatsapp' => array( 'text', 'WhatsApp number, digits only (e.g. 971503235690)' ),
				'company_name'     => array( 'text', 'Company name' ),
				'company_url'      => array( 'text', 'Company website URL' ),
				'social_linkedin'  => array( 'text', 'LinkedIn URL' ),
				'social_facebook'  => array( 'text', 'Facebook URL' ),
				'social_instagram' => array( 'text', 'Instagram URL' ),
			),
		),
		'misc'    => array(
			'title'  => 'Footer & SEO',
			'fields' => array(
				'footer_tagline'  => array( 'textarea', 'Footer tagline' ),
				'seo_description' => array( 'textarea', 'Meta description for search engines' ),
			),
		),
	);

	foreach ( $sections as $slug => $section ) {
		$section_id = 'waqarfolio_' . $slug;
		$wp_customize->add_section(
			$section_id,
			array(
				'title' => $section['title'],
				'panel' => 'waqarfolio_content',
			)
		);

		foreach ( $section['fields'] as $key => $def ) {
			$wp_customize->add_setting(
				$key,
				array(
					'default'           => isset( $defaults[ $key ] ) ? $defaults[ $key ] : '',
					'sanitize_callback' => 'textarea' === $def[0] ? 'sanitize_textarea_field' : ( 'image' === $def[0] ? 'esc_url_raw' : 'sanitize_text_field' ),
				)
			);

			if ( 'image' === $def[0] ) {
				$wp_customize->add_control(
					new WP_Customize_Image_Control(
						$wp_customize,
						$key,
						array(
							'label'       => $def[1],
							'section'     => $section_id,
						)
					)
				);
			} else {
				$wp_customize->add_control(
					$key,
					array(
						'label'       => $def[1],
						'section'     => $section_id,
						'type'        => $def[0],
					)
				);
			}
		}
	}
}
add_action( 'customize_register', 'waqarfolio_customize_register' );
