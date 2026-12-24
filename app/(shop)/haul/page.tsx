import type { Metadata } from "next";
import { HaulPage } from "@/components/pages/haul-page";

export const metadata: Metadata = {
  title: "Haul",
  description:
    "Iron Mile hauls a bike or a group of bikes to destinations such as Sturgis or Daytona, and offers pickup and delivery.",
};

export default function ShopHaulPage() {
  return (
    <div className="shop-inner">
      <HaulPage />
    </div>
  );
}
