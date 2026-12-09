import { ReactNode } from "react";

/** Quick links grouped by category for the footer. */
const quickLinks: { label: string; href: string }[] = [
  { label: "Home", href: "/" },
  { label: "Programmes", href: "/programmes" },
  { label: "Facilities", href: "/facilities" },
  { label: "Donate", href: "/donate" },
  { label: "Member Dashboard", href: "/member" },
  { label: "Staff Dashboard", href: "/staff" },
  { label: "About", href: "/" },
  { label: "Contact", href: "/" },
];

/** Social media links with inline SVG icons. */
const socialLinks = [
  {
    label: "Twitter",
    href: "https://x.com/riversidecomh",
    svgPath: "M16 8C5.58 8 0 13.58 0 20s5.58 12 12 12 12-5.58 12-12S20.58 8 16 8zM12 20c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8zM2 9c0-2.2 1.8-4 4-4h4.26l8.86-8.86c.44-.44 1.02-.44 1.46 0l8.86 8.86c.44.44.44 1.02 0 1.46L4.26 26.74C2.88 27.18 2 29.32 2 31.5v4h16v-4c0-2.21-1.8-4-4-4zM96 4c4.41 0 8 3.59 8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8S96 4 96 4zm0 16c-4.41 0-8 3.59-8 8s3.59 8 8 8 8-3.59 8-8-3.59-8-8-8S96 20 96 20zM22 12c-2.2 0-4 1.8-4 4h12c0-2.2-1.8-4-4-4zM44 12c-2.2 0-4 1.8-4 4h12c0-2.2-1.8-4-4-4z",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/+27110000000",
    svgPath: "M16 8C5.58 8 0 13.58 0 20s5.58 12 12 12 12-5.58 12-12S20.58 8 16 8zM13.73 13.05c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.04-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.82 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-2.33c.77-.77 2.05-.77 2.83 0l.42.42 2.33-3.53zM32.16 5.38c-.21-.21-.47-.3-.74-.3l-.16.07-.06.12a1.21 1.21 0 0 0-.1 1.19l.06.11c.21.21.3.47.3 .74l.16.06c.21.06.47.07.74.05l.07-.16a1.21 1.21 0 0 0-1.18-.1l-.11-.06c-.21-.06-.47-.07-.74-.05l-.16.06a1.21 1.21 0 0 0-.06 1.18l.06.11c-.21.21-.3.47-.3.74l-.06.11a1.21 1.21 0 0 0-.1 1.19l-.06.11c-.21.21-.3.47-.3.74l.16.06a1.21 1.21 0 0 0 .06 1.18l-.16.07c-.21.21-.47.3-.74.3l-.16-.06a1.21 1.21 0 0 0-1.18.1l-.06-.11c-.21-.21-.47-.3-.74-.3l-.16.06a1.21 1.21 0 0 0-.05 1.19l.06.11c.21.21.3.47.3.74l-.16.06a1.21 1.21 0 0 0-.05 1.18l-.06.11c-.21.21-.3.47-.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l-.16.06a1.21 1.21 0 0 0-.05 1.18l-.06.11c-.21.21-.3.47-.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l.16.06c1 0 13.48-6.39 18.88-11.27 4.33-4.33 4.33-11.27 0-15.6-4.33-4.33-11.27-4.33-15.6 0-4.33 4.33-4.33 4.33-15.6zM13.73 13.05c-.77-.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33 2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33-2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33-2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33-2.33c-.77.77-2.05.77-2.83 0l-.42.42-2.33-2.33c-.77.77-2.05-.13-2.83-1.13zM32.16 5.38c.21.21.47.3.74.3l.16-.06c.21-.06.47-.07.74-.05l-.16.06a1.21 1.21 0 0 0 .05 1.18l.06.11c.21.21.3.47.3.74l-.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l-.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18l.06.11c.21.21.3.47.3.74l.16.06a1.21 1.21 0 0 0-.05 1.18",
  },
] as const;

/** Aria-label base for social links. */
const SOCIAL_ARIA_BASE = "Riverside Community Hub social media";

export function Footer({
  links: overrideLinks,
  socials: overrideSocials,
}: {
  links?: typeof quickLinks;
  socials: typeof socialLinks;
}): ReactNode {
  const links = overrideLinks ?? quickLinks;
  const socials = overrideSocials ?? socialLinks;

  return (
    <footer className="bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {/* Brand / quick links column */}
          <div>
            <strong className="text-xl font-semibold tracking-wider mb-4 block">
              Riverside Community Hub
            </strong>
            <p className="text-sm text-gray-400 mb-6">
              A community platform for programmes, room bookings, donations, and
              membership.
            </p>
            <nav className="space-y-2">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-gray-300 hover:text-white transition-colors no-underline small"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Programmes column */}
          <div>
            <h4 className="font-semibold text-gray-100 mb-4">Programmes</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="/programmes" className="text-gray-300 hover:text-white transition-colors">
                  Youth Coding Club
                </a>
              </li>
              <li>
                <a href="/programmes" className="text-gray-300 hover:text-white transition-colors">
                  Community Fitness
                </a>
              </li>
              <li>
                <a href="/programmes" className="text-gray-300 hover:text-white transition-colors">
                  Family Arts Workshop
                </a>
              </li>
            </ul>
          </div>

          {/* Facilities & Resources column */}
          <div>
            <h4 className="font-semibold text-gray-100 mb-4">Facilities & Resources</h4>
            <ul className="space-y-1 text-sm">
              <li>
                <a href="/facilities" className="text-gray-300 hover:text-white transition-colors">
                  Book a room
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Equipment
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  Reports
                </a>
              </li>
            </ul>
          </div>

          {/* Social media column */}
          <div>
            <h4 className="font-semibold text-gray-100 mb-4">Follow us</h4>
            <ul className="space-y-3">
              {socials.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    aria-label={SOCIAL_ARIA_BASE + ": " + social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="stroke-0"
                    >
                      <path d={social.svgPath} />
                    </svg>
                    <span className="hidden sm:inline">{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-500 mt-3">
              Links shared for visibility only; no endorsement of third‑party platforms.
            </p>
          </div>
        </div>

        {/* Bottom border */}
        <div className="mt-12 pt-12 border-t border-gray-800 text-center">
          <p className="text-xs text-gray-500">
            2026 Riverside Community Hub · <a href="#" className="hover text-gray-300 transition-colors">Privacy</a>
            · <a href="#" className="hover text-gray-300 transition-colors">Terms</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

/** Pre‑built Footer with the default quick links and social icons. */
export function DefaultFooter() {
  return (
    <Footer
      links={quickLinks}
      socials={socialLinks as typeof socialLinks}
    />
  );
}