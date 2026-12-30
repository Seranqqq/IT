import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, MessageCircle, ExternalLink } from "lucide-react";
import { CONTACT_INFO, SERVICES } from "@/data/services";

export function Footer() {
  return (
    <footer className="bg-[#0b0b0f] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-white flex items-center justify-center">
                <Image
                  src="/tg logo.jpeg"
                  alt="Techgajana IT Support Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-bold text-lg text-white">
                  Techgajana IT Support
                </div>
                <div className="text-xs text-[#f5d082]">
                  Software • Infrastructure • Surveillance
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Reliable business IT solutions—from custom software and KOT
              systems to office networks, local NAS servers, and 24/7 CCTV care.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white/10 hover:bg-[#c8a15b] transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                Call Now
              </a>
              <a
                href={CONTACT_INFO.whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-[#25D366] text-white hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#f5d082]">
              Our Services
            </div>
            <ul className="space-y-2 text-sm text-gray-300">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/ITSupport/services/${svc.slug}`}
                    className="hover:text-[#f5d082] transition-colors"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Website Link */}
          <div className="md:col-span-3 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-[#f5d082]">
              TechGajana Ecosystem
            </div>
            <p className="text-sm text-gray-400">
              Explore our software engineering, mentorship, and innovation hub.
            </p>
            <a
              href={CONTACT_INFO.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f5d082] hover:underline"
            >
              <span>techgajana.org</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <div>
            © 2026 Techgajana IT Support. All rights reserved.
          </div>
          <div>Built with TechGajana Royal Gold &amp; Obsidian Theme</div>
        </div>
      </div>
    </footer>
  );
}
