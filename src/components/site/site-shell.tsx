import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Brand } from "@/components/site/brand";
import { company, navigation } from "@/lib/site-content";

function NavigationLinks({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();

  return navigation.map((item) => (
    <Link
      key={item.href}
      className="site-nav-link"
      to={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  ));
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Brand />
        <nav className="desktop-navigation" aria-label="Main navigation">
          <NavigationLinks />
        </nav>
        <div className="header-actions">
          <Button asChild size="sm">
            <Link to="/career-services">
              Explore Career Services <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <Button
          className="mobile-menu-trigger"
          variant="outline"
          size="icon"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </Button>
      </div>
      <nav
        id="mobile-navigation"
        className="site-container mobile-navigation"
        data-open={menuOpen}
        aria-label="Mobile navigation"
      >
        <NavigationLinks onNavigate={() => setMenuOpen(false)} />
        <Button asChild className="mt-2 w-fit">
          <Link to="/career-services" onClick={() => setMenuOpen(false)}>
            Explore Career Services <ArrowUpRight aria-hidden="true" />
          </Link>
        </Button>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              Career development and recruitment support for people and teams, alongside end-to-end software and digital technology solutions.
            </p>
            <p className="mt-2 text-sm font-medium text-primary">{company.careerTagline}</p>
          </div>
          <nav className="footer-links" aria-label="Explore">
            <h2>Explore</h2>
            <Link to="/about">About Us</Link>
            <Link to="/career-services">Career Services</Link>
            <Link to="/recruitment-support">Recruitment Support</Link>
            <Link to="/it-services">IT & Software Development</Link>
            <Link to="/contact">Contact</Link>
          </nav>
          <nav className="footer-links" aria-label="Policies">
            <h2>Information</h2>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/cancellation">Cancellation & Refunds</Link>
          </nav>
          <div className="footer-links" aria-label="Contact details">
            <h2>Contact</h2>
            <a href={company.contact.phoneHref}>{company.contact.phoneDisplay}</a>
            <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
            <a href={company.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            <span className="text-sm text-muted-foreground">{company.location}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} Karyvian Solutions</span>
          <span>{company.tagline}</span>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="inner-hero">
      <div className="site-container">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="inner-title">{title}</h1>
        <div className="inner-intro">{children}</div>
      </div>
    </section>
  );
}