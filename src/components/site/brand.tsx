import { Link } from "@tanstack/react-router";

import { company } from "@/lib/site-content";
import infogenifyLogo from "@/assets/infogenify-logo.png.asset.json";

export function Brand() {
  return (
    <Link className="brand-lockup" to="/" aria-label={`${company.name} home`}>
      <img className="brand-logo" src={infogenifyLogo.url} alt="Infogenify" />
      <span>
        <span className="brand-tagline">{company.tagline}</span>
      </span>
    </Link>
  );
}