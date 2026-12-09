import Link from "next/link";
import { getService, SERVICE_ORDER } from "@/lib/services-content";

type ServiceItem = {
  slug: string;
  title: string;
  summary?: string | null;
  href?: string | null;
};

const summaries = [
  "Native apps in Kotlin, from offline data and background jobs to Google Play.",
  "Flutter apps for iOS and Android, with API integration and store releases.",
  "Product interfaces, APIs, data models, and deployments.",
  "Mobile features from sign-in and payments to notifications and offline access.",
  "Next.js sites, dashboards, and customer-facing web apps.",
  "Software shaped around the workflows your team needs.",
  "Desktop tools for tasks that belong on the workstation.",
];

export function ServicesShowcase({ services }: { services: ServiceItem[] }) {
  const bySlug = new Map(services.map((service) => [service.slug, service]));
  return (
    <section className="home-section service-section" id="services" aria-labelledby="services-title">
      <div className="container home-split">
        <div className="home-section-head">
          <p className="mono-label"><span>06</span> Services</p>
          <h2 id="services-title">What I build</h2>
        </div>
        <ol className="service-index">
          {SERVICE_ORDER.map((slug, index) => {
            const item = bySlug.get(slug);
            const title = item?.title || getService(slug)?.title;
            const href = item?.href?.trim() || `/services/${slug}`;
            return (
              <li key={slug}>
                <Link href={href}>
                  <span className="mono-label service-index-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                  <div><h3>{title}</h3><p>{item?.summary || summaries[index]}</p></div>
                  <span aria-hidden className="service-index-arrow">↗</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
