import type { Metadata } from "next";
import { ServicePage } from "@/components/pages/service-page";

export const metadata: Metadata = {
  title: "Service",
  description:
    "Full motorcycle service, maintenance, rebuilds, and pickup and delivery at Iron Mile.",
};

export default function ShopServicePage() {
  return (
    <div className="shop-inner">
      <ServicePage />
    </div>
  );
}
