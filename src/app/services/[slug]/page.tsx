import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, ChevronDown } from "lucide-react";
import { notFound } from "next/navigation";
import { ServiceIcon } from "@/components/brand/ServiceIcon";
import { ProjectCover } from "@/components/ProjectCover";
import { StructuredData } from "@/components/StructuredData";
import { listPublishedProjects } from "@/lib/content";
import { projectEditorial } from "@/lib/project-editorial";
import { getService } from "@/lib/services-content";
import { breadcrumb, SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic";

const intents: Record<string, string> = {
  "android-development": "Hire an Android Developer",
  "flutter-development": "Hire a Flutter Developer Remotely",
  "full-stack-development": "Hire a Full-Stack Developer for Mobile & Web",
  "mobile-app-development": "Mobile App Development Services",
  "web-development": "React & Next.js Web Development Services",
  "custom-software-development": "Custom Software Development Services",
  "desktop-application-development": "Desktop Application Developer for Hire",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Services" };
  return {
    title: intents[slug],
    description: service.summary,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const projects = await listPublishedProjects().catch(() => []);
  const related = projects.filter((project) => projectEditorial(project.slug)?.service === slug ||
    project.typeSlugs.includes(slug) ||
    (slug === "mobile-app-development" && projectEditorial(project.slug)?.device === "phone")).slice(0, 3);

  return (
    <main className="service-detail">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [{
          "@type": "Service", name: service.title, description: service.summary,
          url: `${SITE_URL}/services/${slug}`, provider: { "@id": `${SITE_URL}/#service` },
        }, {
          "@type": "FAQPage",
          mainEntity: service.faqs.map(({ q, a }) => ({
            "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }],
      }} />
      <StructuredData data={breadcrumb({ name: "Services", path: "/services" }, { name: service.title, path: `/services/${slug}` })} />
      <div className="service-detail-hero section">
        <div className="container">
          <Link className="case-back" href="/services"><ArrowLeft size={16} strokeWidth={1.8} aria-hidden /> All services</Link>
          <div className="page-intro">
            <span className="feature-icon"><ServiceIcon slug={slug} size={28} /></span>
            <p className="eyebrow">Services</p>
            <h1>{service.title}</h1>
            <p>{service.summary}</p>
            <Link className="btn" href="/contact">Discuss this service <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden /></Link>
          </div>
        </div>
      </div>

      <div className="container section service-detail-body">
        <div className="service-approach">
          <p className="eyebrow">Delivery</p>
          <h2>How I approach {service.title.toLowerCase()}</h2>
          {service.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <section className="service-faq">
          <p className="eyebrow">Questions</p>
          <h2>Frequently asked questions</h2>
          {service.faqs.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}<ChevronDown size={20} strokeWidth={1.8} aria-hidden /></summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
        {related.length ? <section className="service-proof">
          <p className="eyebrow">Selected work</p>
          <h2>Related projects</h2>
          <div className="pg-grid">
            {related.map((project) => (
              <article className="pg-card" key={project.slug}>
                <Link className="pg-media" href={`/portfolio/${project.slug}`}><ProjectCover {...project} interactive={false} /></Link>
                <h3><Link href={`/portfolio/${project.slug}`}>{project.title}</Link></h3>
              </article>
            ))}
          </div>
        </section> : null}
        <div className="case-cta-band"><h2>Have a project in mind?</h2><Link className="btn" href="/contact">Start a project</Link></div>
      </div>
    </main>
  );
}
