import Link from "next/link";

export default function Footer() {
  return <footer className="footer"><div className="footer-inner">
    <Link className="brand brand--footer" href="/"><span className="brand-mark">BL</span><span className="brand-copy"><strong>Boston Luxury</strong><small>Private Chauffeur</small></span></Link>
    <p>Elevated transportation, thoughtfully delivered.</p>
    <div className="footer-meta"><span>© {new Date().getFullYear()} Boston Luxury Limo</span><span>Boston, Massachusetts</span></div>
  </div></footer>;
}
