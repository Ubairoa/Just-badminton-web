"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Award, Calendar, MapPin, Trophy, Users } from "lucide-react";
import { CLUB_INFO, HERO_STATS } from "@/data/clubData";
import type { HeroStat } from "@/types/club";

interface HeroProps {
  onTrialClick: () => void;
}

function StatIcon({ type }: { type: HeroStat["icon"] }) {
  switch (type) {
    case "users":
      return <Users className="h-5 w-5 text-emerald-400" />;
    case "calendar":
      return <Calendar className="h-5 w-5 text-lime-400" />;
    case "trophy":
      return <Trophy className="h-5 w-5 text-sky-400" />;
    case "award":
      return <Award className="h-5 w-5 text-emerald-400" />;
  }
}

export function Hero({ onTrialClick }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={CLUB_INFO.heroImageUrl}
          alt="Pista indoor de bádminton Just_Badminton en Vitoria-Gasteiz"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/90 via-[#0B0F19]/80 to-[#0B0F19]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.12),transparent_50%)]" />
        <div className="court-grid absolute inset-0 opacity-30" />
      </div>

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-[#131B2E]/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-300 backdrop-blur-md sm:text-sm"
          >
            <MapPin className="h-3.5 w-3.5 text-emerald-400" />
            <span>Vitoria-Gasteiz · Álava</span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <span className="text-sky-400">Temporada {CLUB_INFO.season}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-black tracking-tight text-slate-50 uppercase sm:text-6xl lg:text-7xl lg:leading-[1.04]"
          >
            Más que un deporte.{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-lime-400 to-sky-400 bg-clip-text text-transparent">
              Tu pista en Vitoria.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-xl"
          >
            Club de Bádminton <strong className="font-semibold text-slate-100">Just_Badminton</strong>{" "}
            — Formación, competición y pasión por el volante para todas las edades y niveles.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <button
              type="button"
              onClick={onTrialClick}
              className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-emerald-500 px-7 py-4 text-base font-bold text-slate-950 shadow-xl shadow-emerald-500/25 transition-all hover:bg-emerald-400 hover:shadow-emerald-400/35 active:scale-[0.98]"
            >
              Apúntate a una clase de prueba
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#grupos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-[#131B2E]/80 px-7 py-4 text-base font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-sky-400/60 hover:bg-[#18223A] hover:text-sky-300"
            >
              Ver horarios y grupos
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="mt-16 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4"
        >
          {HERO_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#131B2E]/85 p-4 backdrop-blur-md transition-colors hover:border-emerald-500/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0B0F19]/90">
                <StatIcon type={stat.icon} />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-slate-50">{stat.value}</p>
                <p className="text-xs font-medium text-slate-400">{stat.label}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
