export const offers = [
  {
    path: "/service",
    title: "Service",
    copy: "Routine maintenance, full service, rebuilds, and pickup when you want the bike collected.",
  },
  {
    path: "/builds",
    title: "Builds",
    copy: "Motor and performance work, custom audio, cosmetics, suspension, brakes, wheels, and tires.",
  },
  {
    path: "/storage",
    title: "Storage",
    copy: "Climate-controlled winter storage for the months the bike stays off the road.",
  },
  {
    path: "/haul",
    title: "Haul",
    copy: "Hot shot a bike, or a group of bikes, to a destination such as Sturgis or Daytona.",
  },
] as const;

export const services = [
  {
    title: "Routine maintenance",
    copy: "The work that keeps a bike ready for the next ride.",
  },
  {
    title: "Full service",
    copy: "A complete service visit, from inspection through the jobs the bike needs.",
  },
  {
    title: "Rebuilds",
    copy: "Bring a tired machine back to a bike you can trust.",
  },
  {
    title: "Suspension",
    copy: "Setup and repair so the bike sits and tracks the way it should.",
  },
  {
    title: "Brakes",
    copy: "Inspection, service, and replacement for stopping power you can count on.",
  },
  {
    title: "Wheels",
    copy: "Wheel work as part of service or a larger job.",
  },
  {
    title: "Tires",
    copy: "Mount, balance, and replace rubber before it becomes the problem.",
  },
  {
    title: "Full detailing",
    copy: "Clean the bike properly after the work, or as its own visit.",
  },
  {
    title: "Pickup for service",
    copy: "Ask the shop to collect the bike and return it when the work is done.",
  },
] as const;

export const haulStages = [
  {
    label: "1.0 Request",
    title: "Say where the bikes need to be",
    copy: "A single bike or a group. Name the destination. Sturgis and Daytona are the usual examples, not the only possible runs.",
  },
  {
    label: "2.0 Pickup",
    title: "The shop collects the bikes",
    copy: "Hot shot or pickup, depending on the job. This is for riders who want to travel with family or a group when not everyone wants to ride there.",
  },
  {
    label: "3.0 Haul",
    title: "The bikes travel on the trailer",
    copy: "Iron Mile hauls the motorcycles. The people make their own way to the destination.",
  },
  {
    label: "4.0 Drop-off",
    title: "The bikes are waiting when you arrive",
    copy: "Drop-off at the destination. Pickup and delivery for service is a separate request, and it uses the same shop.",
  },
] as const;

export const homeLede =
  "Two builders. Custom Harley work, with room for every motorcycle that comes through the door. Service, builds, storage, and a haul when the group wants the destination without riding every mile.";
