const entries = [
  { slug: "campus-insight-ii-skans", role: "Lead Android Developer · Kodex Technologies", outcome: "10,000+ Google Play downloads. Live Zoom classes, offline downloads, and device-bound access for SKANS.", service: "android-development", device: "phone" },
  { slug: "foxtserve", folder: "foxtserve-property-services", role: "Full-Stack Developer · Kodex Technologies", outcome: "Live in the Kansas City metro with AI phone intake and a separate booking confirmation step.", service: "full-stack-development", device: "browser" },
  { slug: "foxtinn-hotel-operations", role: "Full-Stack / Mobile Developer · Kodex Technologies", outcome: "A live multi-tenant hospitality platform spanning web operations and an iOS and Android app.", service: "full-stack-development", device: "browser" },
  { slug: "baby-sos-childcare", role: "Flutter Developer · Kodex Technologies", outcome: "Available on the App Store, with caregiver discovery, SOS requests, bookings, messaging, and payments.", service: "flutter-development", device: "phone" },
  { slug: "rabbet-paylink-fintech", role: "Android Developer", outcome: "Built OTP sign-in and Android payment workflows for the Egyptian market. The app has 1,000+ downloads on Google Play.", service: "android-development", device: "phone", store: "https://play.google.com/store/apps/details?id=com.raabett.paylink_android" },
  { slug: "parrotpal-ai-calorie-tracker", role: "Android Developer", outcome: "Built a barcode scan-to-log flow for calorie tracking and meal logs.", service: "android-development", device: "phone", privateLinks: true },
  { slug: "forsa-multivendor-ecommerce", role: "Android Developer", outcome: "Built the multi-vendor catalogue, cart, and checkout with REST APIs.", service: "android-development", device: "phone", privateLinks: true },
  { slug: "jkl-therapy-medical", role: "Flutter Developer", outcome: "Built secure sign-in and the patient dashboard for a therapy app.", service: "flutter-development", device: "phone", privateLinks: true },
  { slug: "flutter-web-ecommerce", role: "Flutter Developer", outcome: "Improved the storefront’s responsive layout across desktop, tablet, and mobile.", service: "web-development", device: "browser", privateLinks: true },
] as const;

type EditorialProject = {
  slug: string;
  folder?: string;
  role: string;
  outcome: string;
  service: string;
  device: "phone" | "browser";
  privateLinks?: boolean;
  store?: string;
};

const bySlug = new Map<string, EditorialProject>(entries.map((entry) => [entry.slug, entry]));
const galleryOrder = new Map<string, number>(entries.map(({ slug }, index) => [slug, index]));

export function projectEditorial(slug: string) {
  return bySlug.get(slug);
}

export function projectAppStoreLine(description?: string | null) {
  return description?.match(/^App Store:[ \t]*(https:\/\/apps\.apple\.com\/[^\s]+)[ \t]*$/m);
}

export function orderGallery<T extends { slug: string }>(projects: T[]): T[] {
  return projects.toSorted((first, second) =>
    (galleryOrder.get(first.slug) ?? entries.length) - (galleryOrder.get(second.slug) ?? entries.length),
  );
}

export function projectSlotUrl(slug: string, slot: number) {
  const entry = projectEditorial(slug);
  return entry ? `/projects/${entry.folder || entry.slug}/thumb-${slot}.svg` : null;
}

export function arrangeProjectMedia<T extends { url: string; alt?: string | null }>(slug: string, cover: string | null, screenshots: T[]) {
  const placeholder = projectSlotUrl(slug, 1);
  const slots: Array<{ url: string; alt?: string | null } | null> = placeholder ? [null, null, null] : [];
  const rest = [];
  if (cover) slots[0] = { url: cover };

  for (const image of screenshots) {
    if (image.url === cover) continue;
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
