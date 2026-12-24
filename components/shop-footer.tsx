import Link from "next/link";
import { mediaCredit } from "@/lib/media";
import { contactPlaceholders, navLinks, site } from "@/lib/site";

export function ShopFooter() {
  return (
    <footer className="shop-foot">
      <p className="shop-foot-kicker">Ready when the bike is.</p>
      <p className="shop-wordmark">{site.name}</p>
      <p className="shop-foot-links">
        {navLinks.map((link) => (
          <Link key={link.path} href={link.path}>
            {link.label}
          </Link>
        ))}
        <Link href="#request">Start a request</Link>
      </p>
      <p className="shop-foot-contact">
        {contactPlaceholders.map((item) => (
          <span key={item.label}>
            {item.label}: {item.value}
          </span>
        ))}
      </p>
      <p className="shop-disclaimer">{mediaCredit}</p>
      <p className="shop-disclaimer">{site.harleyDisclaimer}</p>
    </footer>
  );
}
