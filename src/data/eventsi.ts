// Copy and config for the Eventsi case study (/work/eventsi), ported from the design export.

export const IMG = "/images/eventsi";

/** Image files are 2800×1820. */
export const SHOT = { width: 2800, height: 1820 } as const;

export const CHAPTERS: [href: string, label: string][] = [
  ["#overview", "Intro"],
  ["#problem", "Problem"],
  ["#structure", "Structure"],
  ["#create", "Creating"],
  ["#dashboard", "Dashboard"],
  ["#visual", "Visuals"],
  ["#reflection", "Next"],
];

export const META: [term: string, value: string][] = [
  ["Designer", "Rachael Ngotho"],
  ["Role", "Product Designer"],
  ["Scope", "UX and UI design"],
  ["Platform", "Responsive web"],
  ["Tool", "Figma"],
];

/* Scattered inputs organise themselves. */
export const COLS = ["Dashboard", "Events", "Tickets", "Orders"];

/** [note, column index] */
export const BITS: [note: string, col: number][] = [
  ["“How are sales going?”", 0],
  ["Revenue so far?", 0],
  ["Venue and date notes", 1],
  ["Unfinished draft", 1],
  ["VIP price", 2],
  ["Is early bird sold out?", 2],
  ["Guest list", 3],
  ["Lost confirmation", 3],
];

/** Untidy positions: [x %, y %, rotation deg] */
export const SPOTS: [x: number, y: number, r: number][] = [
  [4, 8, -9],
  [52, 4, 6],
  [28, 22, -4],
  [70, 34, 11],
  [8, 48, 7],
  [46, 54, -12],
  [68, 72, 5],
  [20, 76, -6],
];

/* Structure picker: [title, description, image] */
export const PICKER: [title: string, text: string, img: string][] = [
  ["Dashboard", "How your event is doing", "dashboard"],
  ["Events", "All your events, live, draft or past", "events"],
  ["Tickets", "Ticket types, prices and how many are left", "tickets"],
  ["Orders", "Who bought tickets and their details", "orders"],
];

/* Creating an event, sticky story */
export const STEPS: { num: string; title: string; text: string; img: string; alt: string }[] = [
  {
    num: "1",
    title: "Add the basics",
    text: "Name, date, venue and a short description. You can save and leave whenever you like.",
    img: "create",
    alt: "Event details form",
  },
  {
    num: "2",
    title: "Set up tickets",
    text: "Add each ticket type with its price and number. The total adds up by itself, so you can check it fits the venue.",
    img: "pricing",
    alt: "Tickets and pricing step",
  },
  {
    num: "3",
    title: "Check everything",
    text: "See it all on one page, fix anything that looks off and preview the event.",
    img: "review",
    alt: "Review and publish step",
  },
  {
    // DM Sans has no U+2605 glyph; the system fallback star is what the design shows.
    num: "★",
    title: "Publish and share",
    text: "Once the event is live, the link is right there to copy and share.",
    img: "published",
    alt: "Published confirmation screen",
  },
];

/* Dashboard zoom: [title, text, x %, y %, zoom] */
export const KEYS: [title: string, text: string, x: number, y: number, z: number][] = [
  ["Whole screen", "Pick a section to look closer.", 50, 50, 1],
  ["Event switcher", "Shows the event you are looking at and its dates.", 7.8, 19, 2.8],
  ["Three numbers first", "Revenue, tickets sold and orders. Tickets sold is in lime so you see it first.", 46, 27, 1.75],
  ["Sales over time", "See the last 7 or 30 days.", 46, 53, 1.75],
  ["Current event", "Your current event, with a button to manage it.", 86, 38, 2.3],
  ["Latest guests", "The latest people who bought tickets.", 46, 84, 1.75],
  ["Unfinished work", "A draft you can finish in one click.", 86, 84, 2.4],
];

/* Colour swatches: [name, hex, text, dark] */
export const SWATCHES: [name: string, hex: string, text: string, dark?: boolean][] = [
  ["Night", "#202622", "The menu and main text.", true],
  ["Lime", "#D4F77D", "Main buttons and key numbers."],
  ["Mint", "#DAEFE2", "Summary cards and good news."],
  ["White", "#FFFFFF", "Backgrounds for tables and forms."],
];

export const LEDE =
  "A web dashboard that helps event organizers set up events, sell tickets and keep track of their guests.";
