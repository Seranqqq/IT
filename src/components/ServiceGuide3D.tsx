"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { MessageSquareText } from "lucide-react";

interface ServiceGuide3DProps {
  question: string;
  fromSide: "left" | "right";
  isDark: boolean;
}

export function ServiceGuide3D({
  question,
  fromSide,
  isDark,
}: ServiceGuide3DProps) {
  const isLeft = fromSide === "left";
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.25 });
  const [revealed, setRevealed] = useState(false);
  const [typedCount, setTypedCount] = useState(0);

  // Reveal when scrolled into view (or landed via #hash Back-to-Home link),
  // stay visible when scrolling back up, and reset only at the Hero section.
  useEffect(() => {
    if (isInView) {
      setRevealed(true);
    }
  }, [isInView]);

  useEffect(() => {
    const checkViewport = () => {
      if (window.scrollY < 160) {
        setRevealed(false);
        setTypedCount(0);
        return;
      }
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92 && rect.bottom > 40) {
          setRevealed(true);
        }
      }
    };

    // Handle hash-anchor jumps (e.g., Back to Home -> /ITSupport#protect-my-business)
    const t1 = setTimeout(checkViewport, 120);
    const t2 = setTimeout(checkViewport, 420);

    window.addEventListener("scroll", checkViewport, { passive: true });
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("scroll", checkViewport);
    };
  }, []);

  // Start typing text right after the 3D boy slides in
  useEffect(() => {
    if (!revealed) {
      setTypedCount(0);
      return;
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const startDelay = setTimeout(() => {
      intervalId = setInterval(() => {
        setTypedCount((prev) => {
          if (prev >= question.length) {
            if (intervalId) clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, 65);
    }, 800);

    return () => {
      clearTimeout(startDelay);
      if (intervalId) clearInterval(intervalId);
    };
  }, [revealed, question]);

  const displayedText = question.slice(0, typedCount);
  const isTyping = revealed && typedCount < question.length;

  return (
    <div ref={containerRef} className="perspective-1200">
      <motion.div
        initial={false}
        animate={
          revealed
            ? {
                opacity: 1,
                x: 0,
                rotateY: 0,
                scale: 1,
              }
            : {
                opacity: 0,
                x: isLeft ? -160 : 160,
                rotateY: isLeft ? 28 : -28,
                scale: 0.85,
              }
        }
        transition={{
          duration: 1.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: "preserve-3d" }}
        className={`w-full flex flex-col sm:flex-row items-center gap-5 sm:gap-7 ${
          isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
        }`}
      >
        {/* Free-standing Transparent 3D Boy Cutout (No Card Box) */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transform: "translateZ(30px)" }}
          className={`relative shrink-0 w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 flex items-end justify-center ${
            isLeft ? "lg:-ml-4" : "lg:-mr-4"
          }`}
        >
          <Image
            src="/images/hero-engineer-v2.png"
            alt="Techgajana 3D IT Specialist"
            width={859}
            height={865}
            unoptimized
            className={`w-full h-full object-contain select-none [mask-image:linear-gradient(to_bottom,black_80%,transparent_98%)] [-webkit-mask-image:linear-gradient(to_bottom,black_80%,transparent_98%)] ${
              isLeft ? "-scale-x-100" : ""
            }`}
          />
        </motion.div>

        {/* 3D Speech Bubble with Typewriter Effect */}
        <motion.div
          initial={false}
          animate={
            revealed
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.85 }
          }
          transition={{ duration: 0.35, delay: revealed ? 0.16 : 0 }}
          style={{ transform: "translateZ(44px)" }}
          className={`relative flex-1 w-full sm:min-w-[260px] max-w-md min-h-[9rem] rounded-3xl px-6 py-5 border shadow-[0_22px_50px_rgba(0,0,0,0.16)] ${
            isDark
              ? "bg-[#1a1a24] border-[#c8a15b]/45 text-white"
              : "bg-white border-[#c8a15b]/40 text-[#111827]"
          }`}
        >
          {/* Speech Bubble Pointer Triangle */}
          <span
            aria-hidden="true"
            className={`hidden sm:block absolute top-1/2 -translate-y-1/2 w-4 h-4 rotate-45 border ${
              isLeft
                ? "-left-2 border-r-0 border-t-0"
                : "-right-2 border-l-0 border-b-0"
            } ${
              isDark
                ? "bg-[#1a1a24] border-[#c8a15b]/45"
                : "bg-white border-[#c8a15b]/40"
            }`}
          />

          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#c8a15b] mb-2">
            <MessageSquareText className="w-4 h-4" />
            <span>Techgajana Assistant</span>
          </div>
          <p
            style={{ fontFamily: '"Times New Roman", Times, Georgia, serif' }}
            className={`text-base sm:text-lg lg:text-xl font-semibold leading-relaxed ${
              isDark ? "text-gray-100" : "text-[#111827]"
            }`}
          >
            &ldquo;{displayedText}
            {isTyping ? (
              <span className="inline-block w-0.5 h-5 ml-1 align-middle bg-[#c8a15b] animate-pulse" />
            ) : (
              typedCount > 0 && <>&rdquo;</>
            )}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
