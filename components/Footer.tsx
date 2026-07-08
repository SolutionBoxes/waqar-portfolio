import type { NavLink, SiteConfig, Social } from "@/lib/defaultContent";
import SocialIcon from "@/components/ui/SocialIcon";

export default function Footer({
  navLinks,
  siteConfig,
  socials,
}: {
  navLinks: NavLink[];
  siteConfig: SiteConfig;
  socials: Social[];
}) {
  return (
    <footer className="border-t border-navy/10 bg-navy text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 py-14 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <span className="font-display text-xl font-bold">
              Waqar<span className="text-orange">.</span>
            </span>
            <p className="mt-3 text-sm text-white/60">
              AI-powered SEO and digital marketing built to earn rankings, traffic and
              revenue, not vanity metrics.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-orange hover:text-white"
                >
                  <SocialIcon name={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-10">
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">
                Quick Links
              </h3>
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-white/70 hover:text-orange transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white/50">
                Connect
              </h3>
              <ul className="flex flex-col gap-2">
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-white/70 hover:text-orange transition-colors"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                    className="text-sm text-white/70 hover:text-orange transition-colors"
                  >
                    {siteConfig.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-white/70 hover:text-orange transition-colors"
                  >
                    solutionboxes.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>{siteConfig.company} — {siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
