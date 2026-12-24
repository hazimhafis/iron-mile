import type { Metadata } from "next";
import { StoragePage } from "@/components/pages/storage-page";

export const metadata: Metadata = {
  title: "Storage",
  description:
    "Climate-controlled winter motorcycle storage at Iron Mile, with pickup available.",
};

export default function ShopStoragePage() {
  return (
    <div className="shop-inner">
      <StoragePage />
    </div>
  );
}
