import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { listPublishedServices } from "@/lib/content";
import { getService, SERVICE_ORDER } from "@/lib/services-content";
import { ServiceIcon } from "@/components/brand/ServiceIcon";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mobile, Web & Custom Software Development Services",
  description: "Explore seven development services from Zain Saeed, including native Android, Flutter, full-stack web, custom software, and desktop application development.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const cms = await listPublishedServices().catch(() => []);
  return (
    <main className="section">
      <div className="container">
        <header className="page-intro">
          <p className="eyebrow">Services</p>
          <h1>What I build</h1>
          <p>Android and Flutter apps, web platforms, and the systems that connect them.</p>
        </header>
        <ol className="service-catalog">
          {SERVICE_ORDER.map((slug, index) => {
            const service = getService(slug)!;
            const current = cms.find((item) => item.slug === slug);
            return (
              <li key={slug}>
                <Link href={current?.href?.trim() || `/services/${slug}`}>
                  <span className="mono-label service-index-number" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                  <span className="feature-icon"><ServiceIcon slug={slug} /></span>
                  <div><h2>{current?.title || service.title}</h2><p>{current?.summary || service.summary}</p></div>
                  <ArrowUpRight size={20} strokeWidth={1.8} aria-hidden />
                  <span className="service-catalog-preview"><ServiceIcon slug={slug} size={32} /><strong>{service.title}</strong><span>{service.body[0]}</span></span>
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="case-cta-band"><h2>Discuss your project</h2><Link href="/contact" className="btn">Start a project</Link></div>
      </div>
    </main>
  );
}
