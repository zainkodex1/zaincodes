import { normalizeWorkContext, WORK_CONTEXTS } from "@/lib/project-taxonomy";

const entries = [
  { slug: "beep", organization: "Kodex Technologies", role: "Full-Stack & Flutter Developer", outcome: "Built a multi-role mobility and food-delivery platform for Nassau, combining a Flutter app, a Next.js operations console, and a NestJS backend with real-time trip updates, vendor-led delivery dispatch, and staff-reviewed onboarding.", service: "full-stack-development", device: "phone" },
  { slug: "campus-insight-ii-skans", organization: "Kodex Technologies", role: "Lead Android Developer · Kodex Technologies", outcome: "10,000+ Google Play downloads. Live Zoom classes, offline downloads, and device-bound access for SKANS.", service: "android-development", device: "phone" },
  { slug: "foxtserve", folder: "foxtserve-property-services", organization: "Kodex Technologies", role: "Full-Stack Developer · Kodex Technologies", outcome: "Live in the Kansas City metro with AI phone intake and a separate booking confirmation step.", service: "full-stack-development", device: "browser" },
  { slug: "foxtinn-hotel-operations", organization: "Kodex Technologies", role: "Full-Stack / Mobile Developer · Kodex Technologies", outcome: "A live multi-tenant hospitality platform spanning web operations and an iOS and Android app.", service: "full-stack-development", device: "browser" },
  { slug: "baby-sos-childcare", organization: "Kodex Technologies", role: "Flutter Developer · Kodex Technologies", outcome: "Available on the App Store, with caregiver discovery, SOS requests, bookings, messaging, and payments.", service: "flutter-development", device: "phone" },
  { slug: "rabbet-paylink-fintech", organization: "Kodex Technologies", role: "Android Developer", outcome: "Built OTP sign-in and Android payment workflows for the Egyptian market. The app has 1,000+ downloads on Google Play.", service: "android-development", device: "phone", store: "https://play.google.com/store/apps/details?id=com.raabett.paylink_android" },
  { slug: "parrotpal-ai-calorie-tracker", role: "Android Developer", outcome: "Built a barcode scan-to-log flow for calorie tracking and meal logs.", service: "android-development", device: "phone" },
  { slug: "forsa-multivendor-ecommerce", role: "Android Developer", outcome: "Built the multi-vendor catalogue, cart, and checkout with REST APIs.", service: "android-development", device: "phone" },
  { slug: "jkl-therapy-medical", role: "Flutter Developer", outcome: "Built secure sign-in and the patient dashboard for a therapy app.", service: "flutter-development", device: "phone" },
  { slug: "flutter-web-ecommerce", role: "Flutter Developer", outcome: "Improved the storefront’s responsive layout across desktop, tablet, and mobile.", service: "web-development", device: "browser" },
] as const;

type EditorialProject = {
  slug: string;
  folder?: string;
  organization?: string;
  role: string;
  outcome: string;
  service: string;
  device: "phone" | "browser";
  store?: string;
};

const bySlug = new Map<string, EditorialProject>(entries.map((entry) => [entry.slug, entry]));
const galleryOrder = new Map<string, number>(entries.map(({ slug }, index) => [slug, index]));
const homeOrder = new Map([
  ["beep", 0],
  ["baby-sos-childcare", 1],
  ["foxtinn-hotel-operations", 2],
  ["foxtserve", 3],
  ["campus-insight-ii-skans", 4],
]);

const homeGroups = [
  { id: "kodex", label: "Kodex Technologies", detail: "Mobile apps, web platforms, and internal tools I built at Kodex." },
  ...WORK_CONTEXTS.map(({ id, label, blurb }) => ({ id, label, detail: blurb })),
  { id: "unassigned", label: "Other work", detail: null },
];

export function selectFeaturedWork<T extends { slug: string; isFeatured?: number | null; workContext?: string | null }>(projects: T[]) {
  const featured = projects.filter(({ isFeatured }) => Number(isFeatured) === 1);
  const candidates = featured.length ? featured : projects.slice(0, 6);
  const ordered = [...candidates].sort((a, b) => (homeOrder.get(a.slug) ?? homeOrder.size) - (homeOrder.get(b.slug) ?? homeOrder.size));
  const groups = homeGroups.map((group) => ({ ...group, projects: [] as T[] }));
  for (const project of ordered) {
    const id = projectEditorial(project.slug)?.organization === "Kodex Technologies"
      ? "kodex"
      : normalizeWorkContext(project.workContext);
    groups.find((group) => group.id === id)?.projects.push(project);
  }
  return groups.filter(({ projects }) => projects.length);
}

export function projectEditorial(slug: string) {
  return bySlug.get(slug);
}

export function projectAppStoreLine(description?: string | null) {
  return description?.match(/^App Store:[ \t]*(https:\/\/apps\.apple\.com\/[^\s]+)[ \t]*$/m);
}

export function orderGallery<T extends { slug: string }>(projects: T[]): T[] {
  return [...projects].sort((first, second) =>
    (galleryOrder.get(first.slug) ?? entries.length) - (galleryOrder.get(second.slug) ?? entries.length),
  );
}

export function projectSlotUrl(slug: string, slot: number) {
  const entry = projectEditorial(slug);
  return entry ? `/projects/${entry.folder || entry.slug}/thumb-${slot}.svg` : null;
}

type ProjectImage = { url: string; alt?: string | null };

export function arrangeProjectMedia(slug: string, cover: ProjectImage | null, screenshots: ProjectImage[]) {
  const placeholder = projectSlotUrl(slug, 1);
  const slots: Array<ProjectImage | null> = placeholder ? [null, null, null] : [];
  const rest = [];
  if (cover) slots[0] = cover;

  for (const image of screenshots) {
    if (image.url === cover?.url) continue;
    const path = image.url.split("?")[0];
    const match = path.match(/\/thumb-([1-3])\.[^/]+$/);
    const index = match && placeholder && path.startsWith(placeholder.slice(0, -11)) ? Number(match[1]) - 1 : -1;
    if (index >= 0 && !slots[index]) slots[index] = image;
    else rest.push(image);
  }
  for (const image of rest) {
    const empty = slots.indexOf(null, 1);
    if (empty >= 0) slots[empty] = image;
    else slots.push(image);
  }
  return slots;
}
