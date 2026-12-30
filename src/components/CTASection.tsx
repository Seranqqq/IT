"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle, Sparkles } from "lucide-react";
import { CONTACT_INFO } from "@/data/services";
import { Section3DReveal, Tilt3DCard } from "./Motion3D";

export function CTASection() {
  return (
    <section className="relative py-20 sm:py-24 bg-[#f9fafb] overflow-hidden">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Section3DReveal>
          <Tilt3DCard maxTilt={5} className="group">
            <div className="relative overflow-hidden rounded-[2.25rem] bg-[#0b0b0f] text-white border border-[#c8a15b]/35 px-6 py-14 sm:px-14 sm:py-16 shadow-[0_30px_70px_rgba(11,11,15,0.28)]">
              {/* Ambient Gold Glows */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#c8a15b]/20 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-[#f5d082]/15 blur-3xl"
              />

              <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                <div className="space-y-4 max-w-2xl">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#c8a15b]/40 bg-[#c8a15b]/15 text-[#f5d082] text-xs font-semibold uppercase tracking-widest">
                    <Sparkles className="w-3.5 h-3.5" />
                    Start Your Business Upgrade
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                    Ready to Build, Automate &amp; Protect Your Business?
                  </h2>
                  <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                    Talk directly with our engineering &amp; IT support team to
                    get a tailored plan for your business.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <motion.a
                    href={CONTACT_INFO.phoneHref}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-semibold bg-white text-[#111827] hover:bg-[#f5d082] transition-colors shadow-lg"
                  >
                    <Phone className="w-4 h-4" />
                    Call Now
                  </motion.a>
                  <motion.a
                    href={CONTACT_INFO.whatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full text-sm sm:text-base font-semibold bg-[#25D366] text-white hover:bg-[#1ebe5d] transition-colors shadow-lg"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Us
                  </motion.a>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </Section3DReveal>
      </div>
    </section>
  );
}
