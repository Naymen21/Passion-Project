import Link from "next/link";
import styles from "./marketing.module.css";

/* (marketing) — 15 routes, public. Nav bar at 64px with wordmark left,
   four links and one button right. Footer with legal links. Content
   max-width 1200, gutter 26. Sections are full-bleed colour bands with
   their content centred at 1200. */

const NAV = [
  { href: "/tracks", label: "Branches" },
  { href: "/projects", label: "Quests" },
  { href: "/showcase", label: "Showcase" },
  { href: "/about", label: "About" },
];

const LEGAL = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/safety", label: "Safety" },
  { href: "/contact", label: "Contact" },
];

export default function MarketingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <a href="#main" className={styles.skip}>
        Skip to content
      </a>

      <header className={styles.nav}>
        <div className={`shell ${styles.navInner}`}>
          <Link href="/" className="wordmark" aria-label="Curiora, home">
            <span className="wordmark__square" aria-hidden="true" />
            <span className="wordmark__name">Curiora</span>
          </Link>

          <nav className={styles.navLinks} aria-label="Main">
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Slate, not green. One green action per page, and on the
              landing page that one is the hero's. */}
          <Link href="/signup" className="btn btn--slate">
            Start free
          </Link>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className={styles.footer}>
        <div className={`shell ${styles.footerInner}`}>
          <div className={styles.footerBrand}>
            <span className="wordmark">
              <span className="wordmark__square" aria-hidden="true" />
              <span className="wordmark__name">Curiora</span>
            </span>
            <p className={styles.footerLine}>
              Free to learn, free to build. Every quest ends with someone who
              uses what you made.
            </p>
          </div>

          <nav className={styles.footerLinks} aria-label="Legal">
            {LEGAL.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navLink}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
