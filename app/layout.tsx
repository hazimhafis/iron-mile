import type { Metadata } from "next";
import { Poppins, Unbounded } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-unbounded",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Iron Mile",
    template: "%s · Iron Mile",
  },
  description:
    "Custom motorcycle work, service, climate-controlled storage, and destination hauls. Two builders, almost thirty years on the bench.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${unbounded.variable} h-full`}
    >
      <body className="site-shell">{children}</body>
    </html>
  );
}
