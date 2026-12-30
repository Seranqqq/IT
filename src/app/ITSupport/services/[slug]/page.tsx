import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Phone,
  MessageCircle,
  Layers,
  TrendingUp,
  Award,
  Sparkles,
  Quote,
} from "lucide-react";
import { CONTACT_INFO, SERVICES } from "@/data/services";
import { Footer } from "@/components/Footer";
import { Section3DReveal, Tilt3DCard } from "@/components/Motion3D";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: `${service.tagline} ${service.description}`,
    keywords: [
      service.title,
      service.categoryTags,
      service.badge,
      "Techgajana IT Support",
      "Business IT Support",
      ...service.highlights,
    ],
    alternates: {
      canonical: `/ITSupport/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Techgajana IT Support`,
      description: service.tagline,
      url: `/ITSupport/services/${service.slug}`,
      type: "article",
      images: [
        {
          url: "/tg logo.jpeg",
          width: 1200,
          height: 1200,
          alt: `${service.title} - Techgajana IT Support`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Techgajana IT Support`,
      description: service.tagline,
      images: ["/tg logo.jpeg"],
    },
  };
}

async function ServiceDetailContent({
  paramsPromise,
}: {
  paramsPromise: Promise<{ slug: string }>;
}) {
  const { slug } = await paramsPromise;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: `${service.tagline} ${service.description}`,
    provider: {
      "@type": "ProfessionalService",
      name: CONTACT_INFO.brandName,
      url: `${CONTACT_INFO.website}/ITSupport`,
      telephone: "+91-63826-19604",
    },
    areaServed: "IN",
    url: `${CONTACT_INFO.website}/ITSupport/services/${service.slug}`,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${CONTACT_INFO.website}/ITSupport`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: service.title,
        item: `${CONTACT_INFO.website}/ITSupport/services/${service.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <main className="flex-1 pt-12 sm:pt-16 pb-20">
        {/* Header / Intro */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-16">
          <Link
            href={`/ITSupport#${service.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#6b7280] hover:text-[#815901] transition-colors mb-8"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>

          <div className="max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs font-bold px-3.5 py-1 rounded-full border border-[#c8a15b]/40 text-[#815901] bg-[#f5d082]/25">
                {service.order}
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#815901]">
                {service.badge}
              </span>
              <span className="text-xs font-semibold text-[#6b7280]">
                • {service.categoryTags}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#111827]">
              {service.title}
            </h1>

            <p className="text-lg sm:text-xl text-[#4b5563] leading-relaxed max-w-3xl">
              {service.tagline}
            </p>

            {/* Quick Flow Breadcrumb Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-semibold">
              {["1. Solution", "2. Benefits", "3. Proof", "4. CTA"].map((step, i) => (
                <React.Fragment key={step}>
                  <span className="px-3 py-1 rounded-full bg-white border border-[#e5e7eb] text-[#111827] shadow-xs">
                    {step}
                  </span>
                  {i < 3 && <span className="text-[#c8a15b]">→</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
        </section>

        {/* STEP 1: SOLUTION */}
        <section className="bg-[#0b0b0f] text-white py-20 border-y border-white/10">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Section3DReveal>
              <div className="max-w-3xl mb-12 space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#f5d082]">
                  <Layers className="w-4 h-4 text-[#c8a15b]" />
                  01 • Solution
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {service.solution.headline}
                </h2>
                <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                  {service.solution.summary}
                </p>
              </div>
            </Section3DReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.solution.items.map((item, idx) => (
                <Section3DReveal key={item.title} delay={idx * 0.08}>
                  <Tilt3DCard maxTilt={7} className="h-full group">
                    <div className="h-full rounded-3xl border border-white/10 bg-[#14141b] p-7 space-y-3">
                      <div className="flex items-center gap-2.5 text-[#f5d082] font-bold text-lg">
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-[#c8a15b]" />
                        <span>{item.title}</span>
                      </div>
                      <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </Tilt3DCard>
                </Section3DReveal>
              ))}
            </div>
          </div>
        </section>

        {/* STEP 2: BENEFITS */}
        <section className="py-20 bg-[#f9fafb]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Section3DReveal>
              <div className="max-w-2xl mb-12 space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#815901]">
                  <TrendingUp className="w-4 h-4 text-[#c8a15b]" />
                  02 • Benefits
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
                  {service.benefits.headline}
                </h2>
              </div>
            </Section3DReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {service.benefits.items.map((benefit, idx) => (
                <Section3DReveal key={benefit.title} delay={idx * 0.08}>
                  <Tilt3DCard maxTilt={8} className="h-full group">
                    <div className="h-full rounded-3xl border border-[#e5e7eb] bg-white p-7 shadow-[0_18px_45px_rgba(17,24,39,0.05)] space-y-3">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[#f5d082]/30 text-[#815901]">
                        {benefit.metric}
                      </span>
                      <h3 className="text-xl font-bold text-[#111827]">
                        {benefit.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#4b5563] leading-relaxed">
                        {benefit.detail}
                      </p>
                    </div>
                  </Tilt3DCard>
                </Section3DReveal>
              ))}
            </div>
          </div>
        </section>

        {/* STEP 3: PROOF */}
        <section className="py-20 bg-white border-y border-[#e5e7eb]">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Section3DReveal>
              <div className="max-w-2xl mb-12 space-y-3">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#815901]">
                  <Award className="w-4 h-4 text-[#c8a15b]" />
                  03 • Proof
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
                  {service.proof.headline}
                </h2>
              </div>
            </Section3DReveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Metrics */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
                {service.proof.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#e5e7eb] bg-[#f9fafb] p-5 flex items-center justify-between"
                  >
                    <span className="text-sm font-semibold text-[#4b5563]">
                      {stat.label}
                    </span>
                    <span className="text-2xl font-extrabold text-[#111827]">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Client Case Proof */}
              <div className="lg:col-span-7">
                <Tilt3DCard maxTilt={6} className="h-full group">
                  <div className="h-full rounded-3xl border border-[#c8a15b]/35 bg-gradient-to-br from-[#f9fafb] to-[#f5d082]/15 p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-widest text-[#815901]">
                          Verified Client Result • {service.proof.caseStudy.client}
                        </span>
                        <Quote className="w-6 h-6 text-[#c8a15b]" />
                      </div>
                      <p className="text-lg sm:text-xl font-bold text-[#111827]">
                        {service.proof.caseStudy.result}
                      </p>
                      <p className="text-base text-[#4b5563] italic leading-relaxed">
                        &ldquo;{service.proof.caseStudy.quote}&rdquo;
                      </p>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </div>
        </section>

        {/* STEP 4: CTA */}
        <section className="py-20 bg-[#f9fafb]">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <Section3DReveal>
              <div className="rounded-[2.25rem] bg-[#0b0b0f] text-white border border-[#c8a15b]/40 p-8 sm:p-14 text-center space-y-6 shadow-[0_30px_70px_rgba(11,11,15,0.25)]">
                <span className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#c8a15b]/15 border border-[#c8a15b]/40 text-[#f5d082] text-xs font-semibold uppercase tracking-widest">
                  <Sparkles className="w-3.5 h-3.5" />
                  04 • Get Started
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {service.cta.headline}
                </h2>
                <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto">
                  {service.cta.subtext}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <a
                    href={CONTACT_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-semibold bg-white text-[#111827] hover:bg-[#f5d082] transition-colors shadow-lg"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now
                  </a>
                  <a
                    href={CONTACT_INFO.whatsappUrl(service.cta.whatsappText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-semibold bg-[#25D366] text-white hover:bg-[#1ebe5d] transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Discuss on WhatsApp
                  </a>
                </div>
              </div>
            </Section3DReveal>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-6">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold text-[#111827]">
              Explore Other Services
            </h2>
            <Link
              href="/ITSupport#services"
              className="text-sm font-semibold text-[#815901] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/ITSupport/services/${other.slug}`}
                className="group rounded-2xl border border-[#e5e7eb] bg-white p-6 hover:border-[#c8a15b] hover:shadow-lg transition-all flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-mono font-bold text-[#c8a15b]">
                    {other.order} • {other.badge}
                  </span>
                  <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#815901] transition-colors">
                    {other.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#815901]">
                    {other.categoryTags}
                  </p>
                  <p className="text-xs text-[#6b7280] line-clamp-2">
                    {other.tagline}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111827] group-hover:text-[#c8a15b]">
                  Explore <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#f9fafb] text-[#111827]">
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center py-32 text-sm text-[#6b7280]">
            Loading service details...
          </div>
        }
      >
        <ServiceDetailContent paramsPromise={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
