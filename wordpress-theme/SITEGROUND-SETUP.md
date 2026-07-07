# Launch Guide: Waqarfolio on SiteGround

Follow these steps in order. Total time is about 20 minutes.

## Step 1. Install WordPress on your domain

1. Log in at https://my.siteground.com
2. Open **Websites** and find your domain, or click **New Website** and pick your domain.
3. Choose **Install Application > WordPress** (skip WooCommerce).
4. Set your admin **username** and a strong **password**. This is the login for your control panel, keep it safe.
5. Finish the install and wait for SiteGround to confirm.

Your control panel now lives at: `https://yourdomain.com/wp-admin`

## Step 2. Upload the theme

1. Log in to `https://yourdomain.com/wp-admin`
2. Go to **Appearance > Themes > Add New Theme > Upload Theme**.
3. Choose the file `waqarfolio.zip` and click **Install Now**.
4. Click **Activate**.

The full site is live immediately with all current content built in.

## Step 3. Clean up the WordPress defaults

1. **Pages**: delete the "Sample Page" and "Hello world!" post (Pages / Posts menus).
2. **Settings > Permalinks**: select **Post name** and save (best for SEO).
3. **Plugins**: delete "Hello Dolly" if present.

## Step 4. Make the contact form reliable

WordPress sends form messages with its built-in mailer, which can land in spam.
On SiteGround, fix this once:

1. In **Site Tools > Email > Accounts**, create a mailbox like `forms@yourdomain.com`.
2. In wp-admin, install the plugin **WP Mail SMTP** (Plugins > Add New).
3. In its wizard pick **Other SMTP** and enter the SiteGround mailbox SMTP settings
   (host `mail.yourdomain.com`, port 465, SSL, the mailbox login).
4. Send the test email. Form messages are delivered to **waqarbinattam@gmail.com**
   (change this anytime in Appearance > Customize > Site Content > Contact & Social).

## Step 5. Point your domain (only if the domain is elsewhere)

If your domain is registered outside SiteGround, set its nameservers to the pair
shown in SiteGround **Site Tools > Dashboard** (usually `ns1.siteground.net` and
`ns2.siteground.net`). DNS changes take up to 24 hours.

## Step 6. Turn on HTTPS

1. In **Site Tools > Security > SSL Manager**, issue a **Let's Encrypt** certificate.
2. In **Site Tools > Security > HTTPS Enforce**, switch it on.

## How to edit your website (no coding)

Everything is in `https://yourdomain.com/wp-admin`:

| What you want to change | Where |
| --- | --- |
| Hero headline, intro, buttons, your photo | Appearance > Customize > Site Content > Hero |
| About text, location, languages | Appearance > Customize > Site Content > About |
| Stats numbers | Appearance > Customize > Site Content > Stats Bar |
| Email, phone, WhatsApp, social links | Appearance > Customize > Site Content > Contact & Social |
| Services | "Services" in the left menu |
| Portfolio projects | "Projects" in the left menu (add a Featured Image for a screenshot) |
| Work history | "Experience" in the left menu |
| Results charts | "Client Results" in the left menu |
| Client reviews | "Testimonials" in the left menu |
| Certifications | "Certifications" in the left menu |
| Skill bars | "Skill Groups" in the left menu |

Add, edit or delete entries like normal WordPress posts. Drag the "Order" number
on each entry to control display order (lowest shows first). The Customizer
shows a live preview and nothing goes public until you press **Publish**.

## Recommended plugins (optional)

- **WP Mail SMTP** — reliable form email delivery (step 4).
- **Rank Math SEO** or **Yoast SEO** — sitemaps and extra SEO controls.
- **WP Super Cache** or SiteGround's own **SG Optimizer** — speed.

The theme already outputs meta tags, Open Graph tags and Person/Organization
JSON-LD schema on its own, so an SEO plugin is a bonus, not a requirement.
