import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Headphones, Menu, X } from "lucide-react";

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
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function updateHeader() {
      setIsScrolled(window.scrollY > 24);
    }

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <header className={`site-header${isScrolled ? " is-scrolled" : ""}`}>
      <div className="site-container header-inner">
        <Brand />
        <nav className="desktop-navigation" aria-label="Main navigation">
          <NavigationLinks />
        </nav>
        <div className="header-actions">
          <Button asChild size="sm" variant="ghost" className="support-button">
            <a href={`mailto:${company.contact.email}`}>
              <Headphones aria-hidden="true" /> Support
            </a>
          </Button>
          <Button asChild size="sm" className="header-enquiry-button">
            <Link to="/contact">
              Start an enquiry <ArrowUpRight aria-hidden="true" />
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
        {menuOpen ? (
          <>
            <NavigationLinks onNavigate={() => setMenuOpen(false)} />
            <div className="mobile-navigation-actions">
              <Button asChild variant="outline">
                <a href={`mailto:${company.contact.email}`} onClick={() => setMenuOpen(false)}>
                  <Headphones aria-hidden="true" /> Contact support
                </a>
              </Button>
              <Button asChild>
                <Link to="/contact" onClick={() => setMenuOpen(false)}>
                  Start an enquiry <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </>
        ) : null}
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
          <span>© {year} Infogenify</span>
          <span>{company.tagline}</span>
        </div>
        <p className="footer-disclaimer">Career support does not guarantee interviews, employment, or placement.</p>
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

export function PageIntro({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  children: ReactNode;
}) {
  const accentStart = accent ? title.lastIndexOf(accent) : -1;

  return (
    <section className="inner-hero">
      <div className="site-container">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="inner-title">
          {accentStart >= 0 && accent ? (
            <>
              {title.slice(0, accentStart)}
              <span className="gradient-text">{accent}</span>
              {title.slice(accentStart + accent.length)}
            </>
          ) : title}
        </h1>
        <div className="inner-intro">{children}</div>
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{eyebrow}</span>
        </nav>
      </div>
    </section>
  );
}