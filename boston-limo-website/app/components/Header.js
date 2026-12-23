"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const navItems = [{ label: "About", section: "about" }, { label: "Services", section: "services" }, { label: "Contact", section: "contact" }];

export default function Header({ onScrollToSection }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goTo = (event, section) => {
    setIsMenuOpen(false);
    if (onScrollToSection) {
      event.preventDefault();
      onScrollToSection(section);
    }
  };

  return (
    <header className={`site-header ${isScrolled ? "site-header--scrolled" : ""}`}>
      <div className="nav-shell">
        <Link className="brand" href="/" aria-label="Boston Luxury Limo home">
          <span className="brand-mark">BL</span>
          <span className="brand-copy"><strong>Boston Luxury</strong><small>Private Chauffeur</small></span>
        </Link>
        <nav className={`nav-links ${isMenuOpen ? "nav-links--open" : ""}`} aria-label="Main navigation">
          {navItems.map((item) => <a key={item.section} href={`/#${item.section}`} onClick={(event) => goTo(event, item.section)}>{item.label}</a>)}
          <Link href="/book" className="nav-cta" onClick={() => setIsMenuOpen(false)}>Reserve a ride <span aria-hidden="true">↗</span></Link>
        </nav>
        <button className="menu-toggle" onClick={() => setIsMenuOpen((open) => !open)} aria-label={isMenuOpen ? "Close navigation" : "Open navigation"} aria-expanded={isMenuOpen}>
          <FontAwesomeIcon icon={isMenuOpen ? faXmark : faBars} />
        </button>
      </div>
    </header>
  );
}
