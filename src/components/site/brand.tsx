import { Link } from "@tanstack/react-router";

import { company } from "@/lib/site-content";

export function Brand() {
  return (
    <Link className="brand-lockup" to="/" aria-label={`${company.name} home`}>
      <svg className="brand-mark" viewBox="0 0 64 64" role="img" aria-label="">
        <rect x="2" y="2" width="60" height="60" rx="12" fill="currentColor" />
        <path d="M14 45V19h8v11l11-11h10L29 33l15 12H33L22 36v9z" fill="var(--color-primary-foreground)" />
        <path d="M45 37h6v8h-6z" fill="var(--color-brand-teal)" />
        <path d="M45 27h6v8h-6z" fill="var(--color-brand-blue)" />
      </svg>
      <span>
        <span className="brand-name">{company.name}</span>
        <span className="brand-tagline">{company.tagline}</span>
      </span>
    </Link>
  );
}