import React from "react";
import { HeroSection } from "@/components/HeroSection";
import { ServiceSection } from "@/components/ServiceSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { CONTACT_INFO, SERVICES } from "@/data/services";

export default function ITSupportHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: CONTACT_INFO.brandName,
    url: `${CONTACT_INFO.website}/ITSupport`,
    telephone: "+91-63826-19604",
    logo: `${CONTACT_INFO.website}/tg%20logo.jpeg`,
    image: `${CONTACT_INFO.website}/tg%20logo.jpeg`,
    description:
      "End-to-end business IT support including Custom Software Development, Management Suite, KOT System, Office IT Setup, NAS Local Storage Server, and CCTV Installation & Maintenance.",
    areaServed: "IN",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Business IT Support Services",
      itemListElement: SERVICES.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.tagline,
          url: `${CONTACT_INFO.website}/ITSupport/services/${service.slug}`,
        },
      })),
    },
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9fafb] text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main className="flex-1">
        <HeroSection />
        <div id="services">
          {SERVICES.map((service, index) => (
            <ServiceSection
              key={service.slug}
              service={service}
              index={index}
            />
          ))}
        </div>
        <TestimonialsSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
