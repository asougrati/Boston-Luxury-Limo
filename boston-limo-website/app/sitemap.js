const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.bostonluxurylimo.com").replace(/\/$/, "");

export default function sitemap() {
  return [
    {
      url: siteUrl,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${siteUrl}/images/2020-cadillac-escalade-001-1567021710.jpg`],
    },
    {
      url: `${siteUrl}/book`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
  ];
}
