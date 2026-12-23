import Link from "next/link";

const services = [
  { number: "01", image: "/images/airplane.jpg", eyebrow: "Arrive refreshed", title: "Airport transfers", description: "Private, punctual transportation to and from Logan Airport. We monitor your flight and adjust pickup timing, so your chauffeur is ready when you are." },
  { number: "02", image: "/images/clarendon.jpg", eyebrow: "Move with purpose", title: "Corporate travel", description: "Discreet executive transportation for meetings, roadshows, and business travel throughout Boston and the surrounding area." },
  { number: "03", image: "/images/garden.jpg", eyebrow: "Make it memorable", title: "Special events", description: "Refined chauffeured service for weddings, concerts, dinners, and game days—with every detail handled from door to destination." },
];

export default function ServicesHome() {
  return <div className="services-grid">{services.map((service) => (
    <article className="service-card reveal" key={service.title}>
      <img src={service.image} alt="" loading="lazy" /><div className="service-shade" /><div className="service-number">{service.number}</div>
      <div className="service-copy"><span>{service.eyebrow}</span><h3>{service.title}</h3><p>{service.description}</p><Link href="/book">Plan your ride <b aria-hidden="true">→</b></Link></div>
    </article>
  ))}</div>;
}

export const ServicesHomeDesktop = ServicesHome;
export const ServicesHomeMobile = ServicesHome;
