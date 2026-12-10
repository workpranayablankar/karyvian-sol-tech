import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";

type SitePath = "/" | "/career-services" | "/recruitment-support" | "/it-services" | "/contact";

export function ArtCard({
  art,
  title,
  description,
  tag,
  to,
  cta,
  children,
  className = "",
}: {
  art: string;
  title: string;
  description: string;
  tag?: string;
  to?: SitePath;
  cta?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <article className={`art-card ${className}`} data-art={art}>
      <div className="art-card-visual" aria-hidden="true">
        <span className="art-card-orb art-card-orb-one" />
        <span className="art-card-orb art-card-orb-two" />
        <span className="art-card-visual-mark">Infogenify / {art.replaceAll("-", " ")}</span>
      </div>
      <div className="art-card-panel">
        {tag ? <span className="art-card-tag">{tag}</span> : null}
        <h3>{title}</h3>
        <p>{description}</p>
        {children}
        {to && cta ? (
          <Link className="art-card-link" to={to}>
            {cta}<ArrowRight aria-hidden="true" />
          </Link>
        ) : null}
      </div>
    </article>
  );
}