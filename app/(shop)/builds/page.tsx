import type { Metadata } from "next";
import { BuildsPage } from "@/components/pages/builds-page";

export const metadata: Metadata = {
  title: "Builds",
  description:
    "Custom motorcycle builds at Iron Mile: motor and performance, audio, cosmetics, and related work.",
};

export default function ShopBuildsPage() {
  return (
    <div className="shop-inner">
      <BuildsPage />
    </div>
  );
}
