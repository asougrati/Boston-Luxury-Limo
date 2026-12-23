const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bostonluxurylimo.com").replace(/\/$/, "");

export const metadata = {
  title: "Reserve a Private Car in Boston",
  description: "Request a Boston private car, airport transfer, corporate ride, or special-event chauffeur. Share your trip details with Boston Luxury Limo.",
  alternates: {
    canonical: "/book",
  },
  openGraph: {
    title: "Reserve a Private Car in Boston | Boston Luxury Limo",
    description: "Request private chauffeur service for Logan Airport, corporate travel, and special events in Greater Boston.",
    url: `${siteUrl}/book`,
  },
};

export default function BookingLayout({ children }) {
  return children;
}
