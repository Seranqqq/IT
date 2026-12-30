"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  MessageCircle,
  Sparkles,
  ArrowDown,
  Cpu,
  Server,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_INFO } from "@/data/services";
import { Tilt3DCard } from "./Motion3D";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col justify-between py-12 sm:py-16 overflow-hidden bg-[#f9fafb]">
      {/* Animated 3D Perspective Grid & Ambient Gold Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute inset-x-0 bottom-0 h-[55%] opacity-45 overflow-hidden">
          <div className="w-full h-full hero-3d-grid" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#f9fafb] via-[#f9fafb]/85 to-transparent" />

        {/* 3D Floating Gold Glow Orbs */}
        <motion.div
          animate={{
            y: [0, -24, 0],
            x: [0, 14, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#f5d082]/25 blur-3xl"
        />
        <motion.div
          animate={{
            y: [0, 26, 0],
            x: [0, -18, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-0 w-[30rem] h-[30rem] rounded-full bg-[#c8a15b]/15 blur-3xl"
        />
      </div>

      {/* Centered Main Hero Grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT SIDE: Clean Premium Typography + Call & WhatsApp CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-9"
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#c8a15b]/40 bg-[#f5d082]/20 text-[#815901] text-xs font-semibold tracking-[0.18em] uppercase shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#c8a15b]" />
              End-to-End Business IT Partner
            </motion.div>

            {/* Primary Heading */}
            <h1 className="text-5xl sm:text-7xl xl:text-[4.75rem] font-extrabold tracking-tight text-[#111827] leading-[1.15]">
              Techgajana{" "}
              <span className="text-gold-gradient block mt-2">
                IT Support
              </span>
            </h1>

            {/* Crisp Big Business Hook */}
            <p className="text-2xl sm:text-[1.75rem] font-medium text-[#374151] max-w-xl leading-[1.55]">
              Want to get reliable IT support in your business?
            </p>

            {/* Direct Call & WhatsApp Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <motion.a
                href={CONTACT_INFO.phoneHref}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-base bg-[#111827] text-white shadow-[0_16px_34px_rgba(17,24,39,0.22)] hover:bg-[#c8a15b] transition-colors"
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
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-semibold text-base bg-[#25D366] text-white shadow-[0_16px_34px_rgba(37,211,102,0.28)] hover:bg-[#1ebe5d] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </motion.a>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Clean Free-Standing 3D Boy Cutout (No Overlays) */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative flex justify-center items-center"
          >
            <Tilt3DCard maxTilt={9} glare={false} className="w-full max-w-[580px] group">
              <div className="relative flex justify-center items-center preserve-3d">
                {/* Subtle Luxury Gold 3D Halo Ring Behind Character */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute w-80 h-80 sm:w-[26rem] sm:h-[26rem] rounded-full bg-gradient-to-tr from-[#c8a15b]/22 via-[#f5d082]/15 to-transparent blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 bottom-2 h-10 rounded-full bg-[#111827]/15 blur-xl"
                />

                {/* Free-standing Transparent 3D Boy Image pointing left with soft bottom fade */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative w-full flex justify-center"
                >
                  <Image
                    src="/images/hero-engineer-v2.png"
                    alt="Techgajana 3D IT Support Specialist pointing to business IT services"
                    width={859}
                    height={865}
                    priority
                    unoptimized
                    className="w-full max-w-[540px] lg:max-w-[580px] h-auto object-contain select-none [mask-image:linear-gradient(to_bottom,black_80%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_80%,transparent_98%)]"
                  />
                </motion.div>

                {/* Floating 3D Badge 1 - Top Left */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transform: "translateZ(40px)" }}
                  className="hidden sm:flex items-center gap-2.5 absolute -left-2 top-8 px-4 py-2.5 rounded-2xl bg-[#0b0b0f]/95 text-white border border-[#c8a15b]/40 shadow-xl"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#c8a15b]/20 flex items-center justify-center text-[#f5d082]">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold">Custom Software</div>
                    <div className="text-[10px] text-gray-300">Web &amp; KOT Suites</div>
                  </div>
                </motion.div>

                {/* Floating 3D Badge 2 - Bottom Left */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{
                    duration: 4.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.6,
                  }}
                  style={{ transform: "translateZ(45px)" }}
                  className="hidden sm:flex items-center gap-2.5 absolute left-0 bottom-10 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur border border-[#c8a15b]/35 shadow-xl"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#f5d082]/30 flex items-center justify-center text-[#815901]">
                    <Server className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#111827]">NAS &amp; Office IT</div>
                    <div className="text-[10px] text-[#6b7280]">Local Cloud &amp; LAN</div>
                  </div>
                </motion.div>

                {/* Floating 3D Badge 3 - Anchored Cleanly Over Base Edge */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 5.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1,
                  }}
                  style={{ transform: "translateZ(36px)" }}
                  className="flex items-center gap-2 absolute right-4 bottom-2 px-5 py-2.5 rounded-full bg-[#c8a15b] text-white shadow-[0_12px_28px_rgba(200,161,91,0.38)] text-xs font-semibold"
                >
                  <ShieldCheck className="w-4 h-4" />
                  24/7 CCTV &amp; Support
                </motion.div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Cue Anchored Cleanly at Bottom */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="relative z-10 pt-8 flex justify-center"
      >
        <a
          href="#services"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#6b7280] hover:text-[#815901] transition-colors"
        >
          <span>Explore Our Services</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#c8a15b]" />
          </motion.span>
        </a>
      </motion.div>
    </section>
  );
}
