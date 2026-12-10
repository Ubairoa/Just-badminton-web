"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Check, Clock, MapPin, Sparkles } from "lucide-react";
import { GROUP_TABS, TRAINING_GROUPS } from "@/data/clubData";
import type { GroupCategoryId } from "@/types/club";

interface GroupsScheduleProps {
  onSelectGroupForTrial: (groupId: string) => void;
}

export function GroupsSchedule({ onSelectGroupForTrial }: GroupsScheduleProps) {
  const [activeTab, setActiveTab] = useState<GroupCategoryId>("all");

  const visibleGroups =
    activeTab === "all"
      ? TRAINING_GROUPS
      : TRAINING_GROUPS.filter((group) => group.id === activeTab);

  return (
    <section
      id="grupos"
      className="relative border-y border-slate-800/80 bg-[#0E1424]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
            Temporada 2026/2027
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Grupos, niveles y horarios
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Filtra por categoría para consultar días, franja horaria, sede de entrenamiento en
            Vitoria-Gasteiz y cuota orientativa.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filtrar grupos de entrenamiento"
          className="mt-9 flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-[#0B0F19]/90 p-2"
        >
          {GROUP_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive ? "text-slate-950" : "text-slate-400 hover:text-slate-100"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeGroupTab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-emerald-500 shadow-md shadow-emerald-500/20"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className={`mt-8 grid gap-6 ${
            visibleGroups.length === 1 ? "max-w-2xl grid-cols-1" : "md:grid-cols-2"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group) => (
              <motion.article
                key={group.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                className={`flex flex-col justify-between rounded-3xl border bg-[#131B2E] p-7 transition-all hover:border-emerald-500/50 ${
                  group.featured
                    ? "border-emerald-500/35 shadow-lg shadow-emerald-950/30"
                    : "border-slate-800"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-0.5 text-xs font-semibold text-sky-400">
                          {group.ageRange}
                        </span>
                        <span className="rounded-full border border-slate-700 bg-[#0B0F19] px-3 py-0.5 text-xs font-medium text-slate-300">
                          {group.levelTag}
                        </span>
                      </div>
                      <h3 className="font-display mt-3 text-2xl font-bold text-slate-50">
                        {group.name}
                      </h3>
                    </div>

                    <div className="text-right">
                      <span className="font-display text-3xl font-black text-emerald-400">
                        {group.monthlyPrice}
                      </span>
                      <span className="block text-xs font-medium text-slate-400">/ mes</span>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 rounded-2xl border border-slate-800/90 bg-[#0B0F19]/80 p-4 sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                          Días
                        </p>
                        <p className="text-sm font-semibold text-slate-100">{group.days}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                          Horario
                        </p>
                        <p className="text-sm font-semibold text-slate-100">{group.schedule}</p>
                        {group.extraNote && (
                          <p className="text-xs font-medium text-emerald-400">{group.extraNote}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <div>
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                          Sede de entrenamiento
                        </p>
                        <p className="text-sm font-medium text-slate-200">{group.venue}</p>
                      </div>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-slate-400">{group.focus}</p>

                  <ul className="mt-4 space-y-2">
                    {group.highlights.map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-4 border-t border-slate-800/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-start gap-1.5 text-xs text-slate-400">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <span>{group.annualNote}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectGroupForTrial(group.id)}
                    className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-300 ring-1 ring-emerald-500/35 transition-all hover:bg-emerald-500 hover:text-slate-950"
                  >
                    Probar este grupo
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
