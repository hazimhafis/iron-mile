"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, site } from "@/lib/site";

export function ShopHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="shop-nav">
      <Link className="shop-wordmark" href="/">
        {site.name}
      </Link>
      <div className="shop-nav-actions">
        <Link className="shop-btn shop-btn-accent shop-inquire" href="#request">
          Start a request
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger
            render={<Button variant="outline" className="shop-btn shop-btn-ink" />}
          >
            Menu
          </SheetTrigger>
          <SheetContent side="right" className="shop-sheet">
            <SheetHeader>
              <SheetTitle>{site.name}</SheetTitle>
            </SheetHeader>
            <nav className="shop-sheet-nav" aria-label="Primary">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  href={link.path}
                  aria-current={pathname === link.path ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link href="#request" onClick={() => setOpen(false)}>
                Start a request
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
