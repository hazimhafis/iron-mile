import type { ReactNode } from "react";
import { ShopFooter } from "@/components/shop-footer";
import { ShopHeader } from "@/components/shop-header";

export default function ShopLayout({ children }: { children: ReactNode }) {
  return (
    <div className="shop">
      <ShopHeader />
      <main className="site-main">{children}</main>
      <ShopFooter />
    </div>
  );
}
