<?php
/**
 * Shipped default content. The site renders complete from these values right
 * after activation; anything edited in the admin overrides them.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Customizer (singleton) defaults.
 */
function waqarfolio_defaults() {
	return array(
		// Hero.
		'hero_badge'          => 'Founder & CEO, Solution Boxes FZC LLC',
		'hero_heading_start'  => 'Waqar Ali —',
		'hero_heading_accent' => 'AI-Powered SEO',
		'hero_heading_end'    => '& Digital Marketing Expert',
		'hero_tagline'        => 'Digital Marketing Expert | SEO Specialist | WordPress, E-commerce & Social Media Manager | Founder & CEO of Solution Boxes',
		'hero_intro'          => '6+ years turning technical SEO, WordPress builds and e-commerce systems into measurable revenue, built around AI driven entity SEO, topical authority and AEO/GEO strategy so brands show up in Google and in AI answers.',
		'hero_cta_primary'    => 'Book a Free Consultation',
		'hero_cta_secondary'  => 'View My Work',
		'hero_badges'         => "Claude 101 Certified\nAhrefs Certified Specialist\nSemrush Academy — International SEO",
		'hero_location_pill'  => 'Based in Dubai, UAE',
		'hero_photo'          => '',

		// About.
		'about_heading' => 'I build brands that rank, and convert.',
		'about_p1'      => 'I started Solution Boxes FZC LLC in 2021 with one goal. Build marketing that earns rankings and sales instead of chasing likes. Six years later that agency has shipped 1,000+ content projects, 100+ websites and 50+ SEO projects for clients across the UAE and beyond.',
		'about_p2'      => 'My work sits at the intersection of technical SEO and AI. I structure content around entities and topical authority so it ranks in Google, and I build it to answer questions directly so AI Overviews and answer engines can cite it too. That is the AEO and GEO layer most agencies still ignore.',
		'about_p3'      => 'Outside of SEO strategy, I ship the full stack a brand needs to grow. WordPress and WooCommerce builds, marketplace listings on Amazon and Noon, content and social systems, and the AI automation that ties it all together using Claude AI, WhatsApp API and n8n.',
		'about_location'  => 'Dubai, United Arab Emirates',
		'about_languages' => 'English, Urdu, Punjabi',
		'about_current'   => 'Founder & CEO, Solution Boxes FZC LLC',
		'about_current_note' => 'Scaled to 1,000+ content projects, 100+ websites and 50+ SEO projects.',

		// Stats: one per line as "Label: value: suffix: prefix" (suffix/prefix optional).
		'stats_lines' => "Years Experience: 6: +\nContent Projects: 1000: +\nWebsites Delivered: 100: +\nSEO Projects: 50: +\nClient Sales Generated: 100000: +: AED",

		// Contact and socials. contact_email is shown publicly on the site;
		// inquiry_email is where the contact form messages are delivered.
		'inquiry_email'    => 'waqarbinattam@gmail.com',
		'contact_email'    => 'waqar@solutionboxes.com',
		'contact_phone'    => '+971 50 323 5690',
		'contact_whatsapp' => '971503235690',
		'company_name'     => 'Solution Boxes FZC LLC',
		'company_url'      => 'https://solutionboxes.com',
		'social_linkedin'  => 'https://www.linkedin.com/in/waqarbinattam/',
		'social_facebook'  => 'https://www.facebook.com/WaqarBinAttaM',
		'social_instagram' => 'https://www.instagram.com/waqarbinattam/',

		// Footer.
		'footer_tagline' => 'AI-powered SEO and digital marketing built to earn rankings, traffic and revenue, not vanity metrics.',

		// SEO.
		'seo_description' => 'Waqar Ali is a Dubai based SEO and AI automation expert with 6+ years of experience in technical SEO, WordPress, e-commerce and social media, known for AI driven entity SEO, topical authority and AEO/GEO ranking strategies.',
	);
}

/**
 * Fallback content for the custom post types, used until real posts exist.
 * Shapes mirror the meta fields registered in inc/meta-boxes.php.
 */
function waqarfolio_content_defaults() {
	return array(
		'services' => array(
			array(
				'title'   => 'Technical & AI SEO',
				'icon'    => 'search',
				'summary' => 'Entity SEO, topical authority and AEO/GEO strategy that structures content so both Google and AI search engines can find it, understand it and cite it.',
			),
			array(
				'title'   => 'WordPress & WooCommerce Development',
				'icon'    => 'code',
				'summary' => 'Custom WordPress builds and WooCommerce stores designed for speed, conversion and clean on-page SEO from the first line of code.',
			),
			array(
				'title'   => 'E-commerce & Marketplace Optimization',
				'icon'    => 'shopping-cart',
				'summary' => 'Listing structure, keyword mapping and conversion optimization across Amazon, Noon and Shopify to turn traffic into orders.',
			),
			array(
				'title'   => 'Social Media & Content Strategy',
				'icon'    => 'camera',
				'summary' => 'Reels, product photography and videography paired with a content calendar built to support brand visibility and search demand.',
			),
			array(
				'title'   => 'AI Automation & Workflow Systems',
				'icon'    => 'workflow',
				'summary' => 'Claude AI, WhatsApp API and n8n/Node.js integrations that automate lead capture, replies and reporting so client teams move faster.',
			),
			array(
				'title'   => 'Paid Ads Management',
				'icon'    => 'target',
				'summary' => 'Google Ads and Meta Ads campaigns built on top of a solid SEO foundation, so paid spend supports organic growth instead of masking its absence.',
			),
		),

		'experience' => array(
			array(
				'title'    => 'Founder & CEO',
				'company'  => 'Solution Boxes',
				'location' => 'Dubai / Remote',
				'period'   => '2021 — Present',
				'points'   => "Scaled the agency to 1,000+ content projects, 100+ websites and 50+ SEO projects across UAE and international clients.\nBuilt and led a cross-functional team covering SEO, web development, content and paid media.\nSet the AI-driven SEO methodology used across every client engagement, combining entity SEO with topical authority.",
			),
			array(
				'title'    => 'E-commerce, Digital Marketing, SEO & Social Media Manager',
				'company'  => 'RK Custom',
				'location' => 'Dubai',
				'period'   => 'Jun 2025 — Present',
				'points'   => "Built rkcustomshop.com from the ground up with 200+ product listings.\nDesigned and executed an AI-based SEO strategy that drove 2.5K users and 41.6K impressions in 3 months.\nGenerated 55+ inquiries and 5 direct sales with zero paid ad spend.",
			),
			array(
				'title'    => 'Digital Marketer, SEO, AI SEO & Social Media Manager',
				'company'  => 'Alpha Teknik Industries LLC',
				'location' => 'Dubai',
				'period'   => 'May 2024 — Jun 2025',
				'points'   => "Ran a full digital marketing strategy that generated AED 100,000 in sales within 3 months.\nOptimized Amazon UAE and Noon marketplace listings for visibility and conversion.\nImplemented GA4, Google Search Console and Google Tag Manager for full-funnel tracking.",
			),
		),

		'projects' => array(
			array(
				'title'   => 'rkcustomshop.com',
				'url'     => 'https://rkcustomshop.com',
				'summary' => 'Website design, 200+ product listings, on-page and technical SEO, conversion optimization.',
				'tags'    => 'Web Design, E-commerce, SEO',
			),
			array(
				'title'   => 'emiratigo.com',
				'url'     => 'https://emiratigo.com',
				'summary' => 'Website design, product listing, SEO optimization, content structure.',
				'tags'    => 'Web Design, SEO, Content',
			),
			array(
				'title'   => 'alphateknik.ae',
				'url'     => 'https://alphateknik.ae',
				'summary' => 'Website design, SEO implementation, analytics setup, performance optimization.',
				'tags'    => 'Web Design, SEO, Analytics',
			),
			array(
				'title'   => 'lemandxb.com',
				'url'     => 'https://lemandxb.com',
				'summary' => 'Website design, product listing, on-page SEO, UX/UI optimization. Worldwide Meta Ads campaign brought 200+ caravan inquiries in one week.',
				'tags'    => 'Web Design, SEO, Meta Ads',
			),
			array(
				'title'   => 'trailshocks.com',
				'url'     => 'https://trailshocks.com',
				'summary' => 'E-commerce design, product listing, performance optimization.',
				'tags'    => 'E-commerce, Performance',
			),
			array(
				'title'   => 'poojacontracting.com',
				'url'     => 'https://poojacontracting.com',
				'summary' => 'Corporate website design, structure optimization, performance improvements.',
				'tags'    => 'Corporate, Web Design',
			),
		),

		'results' => array(
			array(
				'title'          => 'Alpha Teknik Industries LLC',
				'campaign'       => 'Full Digital Marketing Strategy',
				'headline'       => 'AED 100,000+',
				'headline_label' => 'in sales within 3 months',
				'chart_type'     => 'bars',
				'chart_label'    => 'Cumulative sales growth (3 months)',
				'chart_data'     => "Month 1: 28\nMonth 2: 61\nMonth 3: 100",
				'points'         => "SEO, social media and marketplace strategy running together\nAmazon UAE and Noon listings optimized for conversion\nGA4, GSC and GTM tracking behind every number",
			),
			array(
				'title'          => 'Leman DXB',
				'campaign'       => 'Worldwide Meta Ads, Caravan Sales',
				'headline'       => '200+',
				'headline_label' => 'inquiries in one week',
				'chart_type'     => 'bars',
				'chart_label'    => 'Daily inquiries during campaign week',
				'chart_data'     => "Day 1: 18\nDay 2: 34\nDay 3: 52\nDay 4: 66\nDay 5: 79\nDay 6: 90\nDay 7: 100",
				'points'         => "Single Meta Ads campaign targeted worldwide\nCaravan product positioning and creative built for direct response\nInquiry flow routed straight to WhatsApp for fast follow-up",
			),
			array(
				'title'          => 'RK Custom',
				'campaign'       => 'AI-Based SEO, Zero Paid Ads',
				'headline'       => '2.5K users',
				'headline_label' => 'and 41.6K impressions in 3 months',
				'chart_type'     => 'line',
				'chart_label'    => 'Organic user growth (3 months)',
				'chart_data'     => "Month 1: 15\nMonth 2: 48\nMonth 3: 100",
				'points'         => "rkcustomshop.com built from scratch with 200+ product listings\n55+ inquiries and 5 direct sales, all organic\nEntity SEO and topical authority, no ad spend",
			),
		),

		'testimonials' => array(
			array(
				'title' => 'RK Custom',
				'role'  => 'E-commerce Client, Dubai',
				'quote' => 'Waqar built our store from nothing and had 200+ products live with a real SEO strategy behind them. Within three months we had 2.5K visitors and over 55 inquiries without spending a dirham on ads.',
			),
			array(
				'title' => 'Alpha Teknik Industries LLC',
				'role'  => 'Industrial Client, Dubai',
				'quote' => 'His digital marketing strategy generated AED 100,000 in sales in our first three months working together. Our Amazon and Noon listings finally started converting.',
			),
			array(
				'title' => 'Leman DXB',
				'role'  => 'Caravan Sales Client, Dubai',
				'quote' => 'One worldwide Meta campaign for our caravans brought in more than 200 inquiries in a single week. The leads came straight to WhatsApp ready to talk.',
			),
		),

		'certifications' => array(
			array( 'title' => 'Claude 101', 'issuer' => 'Anthropic', 'year' => '2025', 'featured' => '1' ),
			array( 'title' => 'Certified Specialist', 'issuer' => 'Ahrefs Marketing Intelligence Platform', 'year' => '', 'featured' => '1' ),
			array( 'title' => 'International SEO', 'issuer' => 'Semrush Academy', 'year' => '', 'featured' => '1' ),
			array( 'title' => 'Diploma in Digital Marketing', 'issuer' => 'Ingenious Academy (ISO 9001:2015 Certified)', 'year' => '2025', 'featured' => '' ),
			array( 'title' => 'Digital Marketing, SEO, WordPress, Freelancing', 'issuer' => 'Virtual University / DigiSkills', 'year' => '', 'featured' => '' ),
			array( 'title' => 'Soft Skills Training', 'issuer' => 'OEC & ICMPD', 'year' => '', 'featured' => '' ),
			array( 'title' => 'Diploma of Associate Engineer (Civil Technology)', 'issuer' => 'Punjab Board of Technical Education', 'year' => '', 'featured' => '' ),
			array( 'title' => 'Secondary School Certificate (Science)', 'issuer' => 'BISE Sahiwal', 'year' => '', 'featured' => '' ),
		),

		'skills' => array(
			array(
				'title'  => 'SEO & AI SEO',
				'skills' => "Technical SEO: 95\nEntity SEO & Topical Authority: 92\nAEO / GEO (AI Search Optimization): 90\nOn-Page & Off-Page SEO: 95",
			),
			array(
				'title'  => 'Digital Marketing',
				'skills' => "Google Ads: 85\nMeta Ads: 85\nMarketplace Optimization (Amazon, Noon): 88\nConversion Rate Optimization: 85",
			),
			array(
				'title'  => 'Media & Branding',
				'skills' => "Content Strategy: 90\nSocial Media Management: 88\nProduct Photography & Videography Direction: 80",
			),
			array(
				'title'  => 'Web & E-commerce',
				'skills' => "WordPress Development: 92\nWooCommerce & Shopify: 88\nAI Automation (Claude AI, n8n, WhatsApp API): 82",
			),
			array(
				'title'  => 'Analytics & Tools',
				'skills' => "GA4, GSC & GTM: 92\nAhrefs & SEMrush: 90\nMoz & Surfer SEO: 85",
			),
		),
	);
}
