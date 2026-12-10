import { Link } from "react-router-dom";

const offerings = [
  {
    title: "Community programmes",
    description:
      "Learning, connection, and care activities for community members.",
  },
  {
    title: "Shared facilities",
    description:
      "Rooms and equipment that can be discovered and booked, subject to staff approval.",
  },
  {
    title: "Community support",
    description:
      "Donations and campaigns that support the work of Riverside Community Hub.",
  },
  {
    title: "Membership",
    description:
      "Member access for bookings, notifications, and personal dashboards.",
  },
] as const;

const relatedPages = [
  { label: "Programmes", to: "/programmes" },
  { label: "Facilities", to: "/facilities" },
  { label: "Donate", to: "/donate" },
  { label: "Contact", to: "/contact" },
] as const;

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <header className="max-w-3xl">
        <p className="uppercase tracking-widest text-blue-700 font-bold text-sm mb-2">
          About Riverside
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          A hub for learning, connection, and care.
        </h1>
        <p className="text-lg leading-relaxed text-gray-700">
          Riverside Community Hub connects members, volunteers, and staff
          through community programmes, shared resources, and compassionate
          local action. The platform brings together programme discovery, room
          and equipment bookings, donations, membership, and staff operations.
        </p>
      </header>

      <section aria-labelledby="what-we-offer-heading">
        <h2 id="what-we-offer-heading" className="text-2xl font-bold mb-5">
          What we offer
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 list-none p-0 m-0">
          {offerings.map((offering) => (
            <li key={offering.title} className="bg-white rounded-2xl p-5 shadow-sm">
              <h3 className="font-bold text-lg mb-2">{offering.title}</h3>
              <p className="text-gray-700 leading-relaxed">
                {offering.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section
        aria-labelledby="explore-heading"
        className="bg-blue-50 rounded-2xl p-6"
      >
        <h2 id="explore-heading" className="text-2xl font-bold mb-4">
          Explore Riverside Community Hub
        </h2>
        <ul className="flex flex-wrap gap-3 list-none p-0 m-0">
          {relatedPages.map((page) => (
            <li key={page.to}>
              <Link
                to={page.to}
                className="inline-block bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold no-underline hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {page.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}