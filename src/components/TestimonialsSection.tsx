"use client";

import React from "react";
import { Star, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/services";
import { Section3DReveal, Tilt3DCard } from "./Motion3D";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative py-24 bg-[#f9fafb] text-[#111827] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Section3DReveal>
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="inline-block px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-widest border border-[#c8a15b]/35 bg-[#f5d082]/25 text-[#815901]">
              Client Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Trusted by Growing Businesses
            </h2>
            <p className="text-[#4b5563] text-base">
              Real feedback from business owners running on Techgajana IT Support.
            </p>
          </div>
        </Section3DReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item, idx) => (
            <Section3DReveal key={item.name} delay={idx * 0.1}>
              <Tilt3DCard maxTilt={8} className="h-full group">
                <div className="h-full flex flex-col justify-between rounded-3xl border border-[#e5e7eb] bg-white p-7 shadow-[0_18px_45px_rgba(17,24,39,0.06)] preserve-3d">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#c8a15b]">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#c8a15b]" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-[#f5d082]" />
                    </div>

                    <p className="text-sm sm:text-base text-[#374151] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-[#f3f4f6]">
                    <div className="font-bold text-[#111827] text-sm">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#6b7280]">
                      {item.role}, {item.company}
                    </div>
                    <span className="inline-block mt-2 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#f5d082]/25 text-[#815901]">
                      {item.service}
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </Section3DReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
