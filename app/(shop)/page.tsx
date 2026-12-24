import type { Metadata } from "next";
import { ShopHome } from "@/components/shop-home";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Iron Mile is a custom motorcycle shop. Service, builds, climate-controlled storage, and destination hauls.",
};

export default function HomePage() {
  return <ShopHome />;
}
