"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  LayoutDashboard,
  UtensilsCrossed,
  Network,
  HardDrive,
  Camera,
  CheckCircle2,
  Activity,
  Wifi,
  Shield,
} from "lucide-react";
import { Tilt3DCard } from "./Motion3D";

interface ServiceVisual3DProps {
  slug: string;
  isDark: boolean;
}

export function ServiceVisual3D({ slug, isDark }: ServiceVisual3DProps) {
  const cardBg = isDark
    ? "bg-[#14141b] border-white/10 text-white"
    : "bg-white border-[#e5e7eb] text-[#111827]";

  const subBg = isDark
    ? "bg-white/5 border-white/10"
    : "bg-[#f9fafb] border-[#e5e7eb]";

  return (
    <Tilt3DCard maxTilt={11} className="w-full group">
      <div
        className={`relative rounded-[2rem] border p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.12)] preserve-3d overflow-hidden ${cardBg}`}
      >
        {/* Subtle Gold Ambient Corner Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#c8a15b]/20 blur-3xl"
        />

        {slug === "custom-software-development" && (
          <div className="space-y-4 preserve-3d">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <span className="text-[11px] font-mono text-[#c8a15b] px-2.5 py-0.5 rounded-full bg-[#c8a15b]/10 border border-[#c8a15b]/30">
                production.build
              </span>
            </div>

            <motion.div
              style={{ transform: "translateZ(26px)" }}
              className={`rounded-2xl border p-4 font-mono text-xs space-y-2 ${subBg}`}
            >
              <div className="text-[#815901] dark:text-[#f5d082] font-semibold flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#c8a15b]" />
                <span>// Tailored Business Engine</span>
              </div>
              <div className="text-[#6b7280] space-y-1">
                <div>
                  <span className="text-[#c8a15b]">const</span> workflow ={" "}
                  <span className="text-emerald-600">&quot;automated&quot;</span>;
                </div>
                <div>
                  <span className="text-[#c8a15b]">await</span>{" "}
                  deployScale(&#123; uptime: <span className="text-amber-600">99.9</span> &#125;);
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 gap-3" style={{ transform: "translateZ(36px)" }}>
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className={`rounded-xl border p-3.5 ${subBg}`}
              >
                <div className="text-[11px] text-[#6b7280]">API Latency</div>
                <div className="text-lg font-bold text-[#c8a15b]">18 ms</div>
              </motion.div>
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, delay: 0.4 }}
                className={`rounded-xl border p-3.5 ${subBg}`}
              >
                <div className="text-[11px] text-[#6b7280]">Security</div>
                <div className="text-lg font-bold text-emerald-600">RBAC + SSL</div>
              </motion.div>
            </div>
          </div>
        )}

        {slug === "management-suite" && (
          <div className="space-y-4 preserve-3d">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <LayoutDashboard className="w-4 h-4 text-[#f5d082]" />
                <span>Business Command Center</span>
              </div>
              <span className="text-[11px] text-emerald-400 flex items-center gap-1">
                <Activity className="w-3 h-3" /> Live Sync
              </span>
            </div>

            <div
              style={{ transform: "translateZ(30px)" }}
              className={`rounded-2xl border p-4 ${subBg}`}
            >
              <div className="flex justify-between text-xs text-gray-400 mb-3">
                <span>Monthly Revenue</span>
                <span className="text-[#f5d082] font-semibold">+28.4%</span>
              </div>
              <div className="flex items-end gap-2 h-24">
                {[42, 58, 48, 72, 65, 88, 96].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.07 }}
                    className="flex-1 rounded-t-lg bg-gradient-to-t from-[#815901] via-[#c8a15b] to-[#f5d082]"
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5" style={{ transform: "translateZ(40px)" }}>
              {[
                { k: "Branches", v: "All Active" },
                { k: "Inventory", v: "Auto-Alert" },
                { k: "GST Billing", v: "1-Click" },
              ].map((item) => (
                <div key={item.k} className={`rounded-xl border p-2.5 text-center ${subBg}`}>
                  <div className="text-[10px] text-gray-400">{item.k}</div>
                  <div className="text-xs font-bold text-[#f5d082] mt-0.5">{item.v}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {slug === "kot-system" && (
          <div className="space-y-4 preserve-3d">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <UtensilsCrossed className="w-4 h-4 text-[#c8a15b]" />
                <span>KOT #408 • Table 06</span>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600">
                Printed 0.4s
              </span>
            </div>

            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{ transform: "translateZ(34px)" }}
              className={`rounded-2xl border p-4 space-y-2.5 ${subBg}`}
            >
              {[
                { item: "2x Paneer Tikka Masala", station: "Main Kitchen", status: "Preparing" },
                { item: "3x Butter Naan", station: "Tandoor", status: "Ready" },
                { item: "2x Fresh Lime Soda", station: "Beverage Bar", status: "Served" },
              ].map((row) => (
                <div
                  key={row.item}
                  className="flex items-center justify-between text-xs py-1.5 border-b last:border-b-0 border-[#e5e7eb]/60"
                >
                  <div>
                    <div className="font-semibold">{row.item}</div>
                    <div className="text-[10px] text-[#6b7280]">{row.station}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#f5d082]/30 text-[#815901]">
                    {row.status}
                  </span>
                </div>
              ))}
            </motion.div>

            <div className="flex items-center justify-between text-xs text-[#6b7280]">
              <span>Offline-Resilient POS</span>
              <span className="font-semibold text-[#c8a15b]">Thermal LAN Sync</span>
            </div>
          </div>
        )}

        {slug === "office-it-setup" && (
          <div className="space-y-4 preserve-3d">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Network className="w-4 h-4 text-[#f5d082]" />
                <span>Office Network Topology</span>
              </div>
              <span className="text-[11px] text-[#f5d082] flex items-center gap-1">
                <Wifi className="w-3.5 h-3.5" /> 100% Coverage
              </span>
            </div>

            <div
              style={{ transform: "translateZ(32px)" }}
              className={`rounded-2xl border p-4 space-y-3 ${subBg}`}
            >
              {[
                { name: "Enterprise Firewall & Gateway", status: "Protected" },
                { name: "24-Port Managed PoE+ Switch", status: "1 Gbps Link" },
                { name: "Structured Cat6 Patch Panel", status: "48 Drops" },
              ].map((node, i) => (
                <div key={node.name} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        i === 0 ? "bg-emerald-400 animate-pulse" : "bg-[#f5d082]"
                      }`}
                    />
                    <span>{node.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-gray-300">{node.status}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3" style={{ transform: "translateZ(24px)" }}>
              <div className={`rounded-xl border p-3 ${subBg}`}>
                <div className="text-[10px] text-gray-400">Workstations</div>
                <div className="text-sm font-bold text-white">Ready to Plug</div>
              </div>
              <div className={`rounded-xl border p-3 ${subBg}`}>
                <div className="text-[10px] text-gray-400">Wi-Fi Roaming</div>
                <div className="text-sm font-bold text-[#f5d082]">Zero Dead Zones</div>
              </div>
            </div>
          </div>
        )}

        {slug === "nas-local-storage-server" && (
          <div className="space-y-4 preserve-3d">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <HardDrive className="w-4 h-4 text-[#c8a15b]" />
                <span>Private NAS Vault • RAID-10</span>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-600">
                Healthy
              </span>
            </div>

            {/* 4-Bay NAS Tower Visual */}
            <div
              style={{ transform: "translateZ(34px)" }}
              className="grid grid-cols-4 gap-2.5"
            >
              {[1, 2, 3, 4].map((bay) => (
                <motion.div
                  key={bay}
                  animate={{ opacity: [0.85, 1, 0.85] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: bay * 0.25 }}
                  className={`rounded-xl border p-3 flex flex-col items-center gap-2 ${subBg}`}
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  <div className="w-full h-12 rounded-md bg-[#111827]/10 border border-[#c8a15b]/30 flex items-center justify-center text-[10px] font-mono font-bold text-[#815901]">
                    BAY {bay}
                  </div>
                  <span className="text-[10px] text-[#6b7280]">4 TB</span>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <span className="flex items-center gap-1.5 text-[#6b7280]">
                <Shield className="w-3.5 h-3.5 text-[#c8a15b]" /> Daily Immutable Snapshots
              </span>
              <span className="font-bold text-[#111827]">₹0/mo Cloud Fee</span>
            </div>
          </div>
        )}

        {slug === "cctv-installation-maintenance" && (
          <div className="space-y-4 preserve-3d">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Camera className="w-4 h-4 text-[#f5d082]" />
                <span>4K NVR Live Matrix</span>
              </div>
              <span className="text-[11px] text-rose-400 flex items-center gap-1.5 font-mono">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                REC 24/7
              </span>
            </div>

            <div
              style={{ transform: "translateZ(32px)" }}
              className="grid grid-cols-2 gap-2.5"
            >
              {[
                "CAM-01 • Main Entrance",
                "CAM-02 • Cash Counter",
                "CAM-03 • Warehouse Bay",
                "CAM-04 • Parking Lot",
              ].map((cam) => (
                <div
                  key={cam}
                  className={`rounded-xl border p-3 relative overflow-hidden ${subBg}`}
                >
                  <div className="flex items-center justify-between text-[10px] text-gray-300 mb-4">
                    <span className="font-mono">{cam.split(" • ")[0]}</span>
                    <span className="text-emerald-400">HD</span>
                  </div>
                  <div className="text-xs font-medium text-white">
                    {cam.split(" • ")[1]}
                  </div>
                  <div className="text-[10px] text-[#f5d082] mt-0.5 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Night Vision ON
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Tilt3DCard>
  );
}
