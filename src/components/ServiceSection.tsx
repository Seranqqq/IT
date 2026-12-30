"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ServiceItem } from "@/data/services";
import { Section3DReveal } from "./Motion3D";
import { ServiceGuide3D } from "./ServiceGuide3D";

interface ServiceSectionProps {
  service: ServiceItem;
  index: number;
}

export function ServiceSection({ service, index }: ServiceSectionProps) {
  const isDark = service.theme === "dark";
  // First service (index 0): Boy on Left, Content on Right.
  // Next service (index 1): Content on Left, Boy on Right.
  const boyOnLeft = index % 2 === 0;

  return (
    <section
      id={service.slug}
      className={`relative py-20 sm:py-28 overflow-hidden transition-colors ${
        isDark
          ? "bg-[#0b0b0f] text-white border-y border-white/10"
          : "bg-[#f9fafb] text-[#111827]"
      }`}
    >
      {/* Subtle Ambient Gold Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${
          boyOnLeft ? "-left-32" : "-right-32"
        } top-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl ${
          isDark ? "bg-[#c8a15b]/12" : "bg-[#f5d082]/25"
        }`}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8">
        <Section3DReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* 3D Boy + Typing Animation Column */}
            <div
              className={`lg:col-span-7 flex ${
                boyOnLeft ? "lg:order-1 justify-start" : "lg:order-2 justify-end"
              }`}
            >
              <ServiceGuide3D
                question={service.guideExplanation}
                fromSide={boyOnLeft ? "left" : "right"}
                isDark={isDark}
              />
            </div>

            {/* Service Content Column */}
            <div
              className={`lg:col-span-5 space-y-5 ${
                boyOnLeft ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`font-mono text-xs font-bold px-3.5 py-1 rounded-full border ${
                    isDark
                      ? "border-[#c8a15b]/40 text-[#f5d082] bg-[#c8a15b]/10"
                      : "border-[#c8a15b]/40 text-[#815901] bg-[#f5d082]/25"
                  }`}
                >
                  {service.order}
                </span>
                <span
                  className={`text-xs font-semibold uppercase tracking-widest ${
                    isDark ? "text-[#f5d082]" : "text-[#815901]"
                  }`}
                >
                  {service.badge}
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-tight">
                  {service.title}
                </h2>
                <p
                  className={`text-sm sm:text-base font-semibold tracking-wide ${
                    isDark ? "text-[#f5d082]" : "text-[#815901]"
                  }`}
                >
                  {service.categoryTags}
                </p>
              </div>

              <p
                className={`text-base sm:text-lg leading-relaxed ${
                  isDark ? "text-gray-300" : "text-[#4b5563]"
                }`}
              >
                {service.description}
              </p>

              {/* Concise 3 Bullet Highlights */}
              <ul className="space-y-2.5 pt-1">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm sm:text-base"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-[#c8a15b]" />
                    <span className={isDark ? "text-gray-200" : "text-[#111827]"}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Explore Button -> Solution > Benefits > Proof > CTA Page */}
              <div className="pt-4">
                <motion.div
                  whileHover={{ scale: 1.03, x: 4 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-block"
                >
                  <Link
                    href={`/ITSupport/services/${service.slug}`}
                    className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold transition-all shadow-md ${
                      isDark
                        ? "bg-[#c8a15b] text-white hover:bg-[#f5d082] hover:text-[#111827]"
                        : "bg-[#111827] text-white hover:bg-[#c8a15b]"
                    }`}
                  >
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </Section3DReveal>
      </div>
    </section>
  );
}
