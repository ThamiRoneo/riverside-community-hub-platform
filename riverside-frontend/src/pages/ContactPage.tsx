import { Link } from "react-router-dom";

const contactChannels = [
  {
    label: "WhatsApp",
    href: "https://wa.me/+27110000000",
    description: "Send a message through the community WhatsApp channel.",
  },
  {
    label: "Twitter",
    href: "https://x.com/riversidecomh",
    description: "Send a message or find community updates on Twitter.",
  },
] as const;

const relevantPages = [
  {
    label: "Programmes",
    to: "/programmes",
    description: "Find community programmes and schedules.",
  },
  {
    label: "Facilities",
    to: "/facilities",
    description: "Explore rooms and equipment.",
  },
  {
    label: "Donate",
    to: "/donate",
    description: "Support an active community campaign.",
  },
  {
    label: "Member Dashboard",
    to: "/member",
    description: "Manage bookings, notifications, and your profile.",
  },
  {
    label: "Staff Dashboard",
    to: "/staff",
    description: "Access staff operations, if you have staff access.",
  },
  { label: "About", to: "/about", description: "Learn about Riverside." },
] as const;

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="max-w-3xl">
        <p className="uppercase tracking-widest text-blue-700 font-bold text-sm mb-2">
          Contact
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Contact Riverside Community Hub
        </h1>
        <p className="text-lg leading-relaxed text-gray-700">
          Questions about programmes, facilities, membership, donations, or
          community activity can be shared through our linked channels. Choose a
          relevant page below if you need to take action or find more detail.
        </p>
      </header>

      <section aria-labelledby="contact-channels-heading">
        <h2 id="contact-channels-heading" className="text-2xl font-bold mb-5">
          Ways to connect
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
          {contactChannels.map((channel) => (
            <li key={channel.href} className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-lg mb-2">
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-800 hover:text-blue-900 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
                >
                  {channel.label}
                </a>
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {channel.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="relevant-pages-heading">
        <h2 id="relevant-pages-heading" className="text-2xl font-bold mb-5">
          Relevant pages
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
          {relevantPages.map((page) => (
            <li key={page.to} className="bg-gray-50 rounded-2xl p-5">
              <h3 className="font-bold text-lg mb-2">
                <Link
                  to={page.to}
                  className="text-blue-800 hover:text-blue-900 underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-sm"
                >
                  {page.label}
                </Link>
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {page.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}