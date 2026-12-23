"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowDown, faCarSide, faClock, faShieldHalved, faStar } from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ServicesHome from "./components/ServicesHome";

const advantages = [
  { icon: faClock, title: "Always on time", text: "Flight-aware pickups and carefully planned routes keep your schedule moving." },
  { icon: faCarSide, title: "Immaculate fleet", text: "Premium vehicles, detailed before every ride for a calm and comfortable cabin." },
  { icon: faShieldHalved, title: "Personally invested", text: "Family-owned service with clear pricing and thoughtful attention from booking to arrival." },
];

export default function Home() {
  const about = useRef(null), services = useRef(null), contact = useRef(null);
  const sectionRefs = { about, services, contact };
  const handleScroll = (section) => sectionRefs[section]?.current?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")), { threshold: 0.14 });
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return <main>
    <Header onScrollToSection={handleScroll} />
    <section className="hero">
      <img className="hero-image" src="/images/2020-cadillac-escalade-001-1567021710.jpg" alt="Black Cadillac Escalade at sunset" />
      <div className="hero-overlay" /><div className="hero-glow" />
      <div className="hero-content">
        <div className="hero-kicker"><span /> Boston’s private chauffeur service</div>
        <h1>Every journey,<br /><em>exceptionally</em> driven.</h1>
        <p>Premium airport, corporate, and event transportation—delivered with precision, discretion, and a personal touch.</p>
        <div className="hero-actions"><Link href="/book" className="button button--gold">Reserve your ride <span>↗</span></Link><button className="button button--ghost" onClick={() => handleScroll("services")}>Explore services</button></div>
      </div>
      <div className="hero-proof"><div className="proof-rating"><FontAwesomeIcon icon={faStar} /><span>5.0</span></div><p>Trusted by Boston travelers<br />for every important mile.</p></div>
      <button className="scroll-cue" onClick={() => handleScroll("about")} aria-label="Scroll to about section"><span>Discover</span><FontAwesomeIcon icon={faArrowDown} /></button>
    </section>

    <section className="intro section-shell" id="about" ref={about}>
      <div className="section-label reveal">The Boston Luxury standard</div>
      <div className="intro-heading reveal"><h2>Not simply a ride.<br />A better way to <em>arrive.</em></h2><p>We pair the polish of a premium chauffeur service with the care of a local, family-owned business. Every journey is planned around you—never the other way around.</p></div>
      <div className="advantages">{advantages.map((item, index) => <article className="advantage reveal" key={item.title} style={{ "--delay": `${index * 100}ms` }}><div className="advantage-icon"><FontAwesomeIcon icon={item.icon} /></div><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
    </section>

    <section className="services-section" id="services" ref={services}>
      <div className="section-shell services-header reveal"><div><span className="section-label section-label--light">Travel, tailored</span><h2>Service for every<br /><em>occasion.</em></h2></div><p>From early departures to late celebrations, count on a polished experience at every turn.</p></div>
      <ServicesHome />
    </section>

    <section className="fleet-feature">
      <div className="fleet-image reveal"><img src="/images/fleet.jpg" alt="Boston Luxury Limo fleet" loading="lazy" /></div>
      <div className="fleet-copy reveal"><span className="section-label">Travel beautifully</span><h2>Your private space,<br /><em>between places.</em></h2><p>Sink into a quiet, pristine cabin with room to work, reset, or simply enjoy the drive. Our luxury SUVs and sedans are selected for comfort, presence, and reliability.</p><ul><li>Luxury SUVs and executive sedans</li><li>Professionally maintained and detailed</li><li>Complimentary bottled water</li></ul><Link href="/book" className="text-link">Choose your experience <span>→</span></Link></div>
    </section>

    <section className="contact-section" id="contact" ref={contact}>
      <div className="contact-card reveal"><span className="section-label section-label--light">Ready when you are</span><h2>Let’s plan your<br /><em>next journey.</em></h2><p>Tell us where you’re going. We’ll take care of everything in between.</p><Link href="/book" className="button button--gold">Request a reservation <span>↗</span></Link></div>
      <div className="contact-details reveal"><div><span>Call or text</span><a href="tel:+17816902905">781 690 2905</a></div><div><span>Email</span><a href="mailto:bosluxlimo@gmail.com">bosluxlimo@gmail.com</a></div><div className="social-row"><span>Follow</span><a href="https://www.instagram.com/bostonluxurylimo/" target="_blank" rel="noreferrer" aria-label="Instagram"><FontAwesomeIcon icon={faInstagram} /></a><a href="https://wa.me/17816902905" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FontAwesomeIcon icon={faWhatsapp} /></a></div></div>
    </section>
    <Footer />
  </main>;
}
