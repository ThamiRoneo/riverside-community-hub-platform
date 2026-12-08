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

/** Social media links (icons only — URLs are placeholders; replace with real accounts). */
const socialLinks = [
  { label: "Facebook", href: "https://facebook.com/riversidecommunity", icon: "f" },
  { label: "Twitter", href: "https://x.com/riversidecomh", icon: "t" },
  { label: "WhatsApp", href: "https://wa.me/+27110000000", icon: "w" },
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
                <li key={social.icon}>
                  <a
                    href={social.href}
                    aria-label={SOCIAL_ARIA_BASE + ": " + social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
                  >
                    <span className="text-2xl">
                      {/** Simple icon letters; replace with SVGs or a sprite if desired. */}
                      {social.icon}
                    </span>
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