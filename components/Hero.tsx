"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Award, Calendar, MapPin, Trophy, Users } from "lucide-react";
import type { HeroStat } from "@/types/club";
import { useCms } from "./cms/CmsContext";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";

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
  const { data, editMode, updateData } = useCms();
  const { clubInfo, hero, heroStats } = data;

  return (
    <section
      id="inicio"
      data-component="Hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      <div className={`absolute inset-0 ${editMode ? "" : "pointer-events-none"}`}>
        <EditableImage
          src={clubInfo.heroImageUrl}
          alt="Pista indoor de bádminton Just_Badminton en Vitoria-Gasteiz"
          priority
          sizes="100vw"
          aspect="16:9"
          label="Cambiar fondo del Hero"
          overlayClassName="items-start justify-end p-6 pt-24"
          className="object-cover object-center opacity-25"
          onChange={(url) =>
            updateData((prev) => ({
              ...prev,
              clubInfo: { ...prev.clubInfo, heroImageUrl: url },
            }))
          }
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B0F19]/90 via-[#0B0F19]/80 to-[#0B0F19]" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.16),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(56,189,248,0.12),transparent_50%)]" />
        <div className="court-grid pointer-events-none absolute inset-0 opacity-30" />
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
            <span>
              {clubInfo.city} · {clubInfo.province}
            </span>
            <span className="h-1 w-1 rounded-full bg-slate-600" />
            <EditableText
              value={`Temporada ${clubInfo.season}`}
              multiline={false}
              className="text-sky-400"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  clubInfo: {
                    ...prev.clubInfo,
                    season: val.replace(/^Temporada\s*/i, "").replace(/<[^>]+>/g, ""),
                  },
                }))
              }
            />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-black tracking-tight text-slate-50 uppercase sm:text-6xl lg:text-7xl lg:leading-[1.04]"
          >
            <EditableText
              value={hero.titleMain}
              multiline={false}
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, titleMain: val },
                }))
              }
            />{" "}
            <EditableText
              value={hero.titleHighlight}
              multiline={false}
              className="bg-gradient-to-r from-emerald-400 via-lime-400 to-sky-400 bg-clip-text text-transparent"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, titleHighlight: val },
                }))
              }
            />
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-2xl"
          >
            <EditableText
              as="p"
              value={hero.subtitle}
              className="text-base leading-relaxed text-slate-300 sm:text-xl"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  hero: { ...prev.hero, subtitle: val },
                }))
              }
            />
          </motion.div>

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
              <EditableText
                value={hero.primaryCta}
                multiline={false}
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, primaryCta: val },
                  }))
                }
              />
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>

            <a
              href="#grupos"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-700 bg-[#131B2E]/80 px-7 py-4 text-base font-semibold text-slate-100 backdrop-blur-md transition-all hover:border-sky-400/60 hover:bg-[#18223A] hover:text-sky-300"
            >
              <EditableText
                value={hero.secondaryCta}
                multiline={false}
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    hero: { ...prev.hero, secondaryCta: val },
                  }))
                }
              />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="mt-16 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-24 lg:grid-cols-4"
        >
          {heroStats.map((stat, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 rounded-2xl border border-slate-800/90 bg-[#131B2E]/85 p-4 backdrop-blur-md transition-colors hover:border-emerald-500/40"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#0B0F19]/90">
                <StatIcon type={stat.icon} />
              </div>
              <div className="min-w-0">
                <EditableText
                  as="p"
                  multiline={false}
                  value={stat.value}
                  className="font-display text-lg font-bold text-slate-50"
                  onChange={(val) =>
                    updateData((prev) => ({
                      ...prev,
                      heroStats: prev.heroStats.map((s, i) =>
                        i === idx ? { ...s, value: val } : s
                      ),
                    }))
                  }
                />
                <EditableText
                  as="p"
                  multiline={false}
                  value={stat.label}
                  className="text-xs font-medium text-slate-400"
                  onChange={(val) =>
                    updateData((prev) => ({
                      ...prev,
                      heroStats: prev.heroStats.map((s, i) =>
                        i === idx ? { ...s, label: val } : s
                      ),
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
