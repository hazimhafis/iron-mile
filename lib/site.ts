export const site = {
  name: "Iron Mile",
  tagline: "Custom work, service, storage, and the haul.",
  harleyDisclaimer:
    "Iron Mile is an independent shop. Harley-Davidson is a trademark of Harley-Davidson Motor Company. Iron Mile is not affiliated with, sponsored by, or endorsed by Harley-Davidson.",
} as const;

export const navLinks = [
  { path: "/", label: "Home" },
  { path: "/service", label: "Service" },
  { path: "/builds", label: "Builds" },
  { path: "/storage", label: "Storage" },
  { path: "/haul", label: "Haul" },
] as const;

export const contactPlaceholders = [
  { label: "Phone", value: "Phone to be published" },
  { label: "Email", value: "Email to be published" },
  { label: "Address", value: "Address to be published" },
  { label: "Hours", value: "Hours to be published" },
] as const;

export const requestIntents = [
  { value: "general", label: "General inquiry" },
  { value: "service", label: "Service" },
  { value: "build", label: "Build" },
  { value: "storage", label: "Storage" },
  { value: "haul", label: "Haul" },
  { value: "pickup", label: "Pickup and delivery" },
] as const;

export type RequestIntent = (typeof requestIntents)[number]["value"];
