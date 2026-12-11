"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import type { TrainingGroup } from "@/types/club";
import { useCms } from "./cms/CmsContext";
import { EditableText } from "./cms/EditableText";

interface GroupsScheduleProps {
  onSelectGroupForTrial: (groupId: string) => void;
}

export function GroupsSchedule({ onSelectGroupForTrial }: GroupsScheduleProps) {
  const { data, editMode, updateData } = useCms();
  const { groups, sectionCopy } = data;
  const [activeTab, setActiveTab] = useState<string>("all");

  const tabs = [
    { id: "all", label: "Todos los grupos" },
    ...groups.map((g) => ({ id: g.id, label: g.tabLabel || g.name })),
  ];

  const visibleGroups =
    activeTab === "all" ? groups : groups.filter((group) => group.id === activeTab);

  const updateGroup = (groupId: string, patch: Partial<TrainingGroup>) => {
    updateData((prev) => ({
      ...prev,
      groups: prev.groups.map((g) => (g.id === groupId ? { ...g, ...patch } : g)),
    }));
  };

  const handleAddGroup = () => {
    const newId = `grupo-${Date.now()}` as TrainingGroup["id"];
    const nextGroup: TrainingGroup = {
      id: newId,
      tabLabel: "Nuevo Grupo",
      name: "Nuevo Grupo de Entrenamiento",
      ageRange: "Todas las edades",
      levelTag: "Iniciación / Perfeccionamiento",
      days: "Lunes y Miércoles",
      schedule: "18:00 – 19:30",
      venue: "Polideportivo Aranalde",
      focus: "Describe el enfoque técnico y objetivos principales de este grupo.",
      highlights: [
        "Entrenador titulado en pista",
        "Material de prueba disponible",
        "Ambiente cercano y dinámico",
      ],
      monthlyPrice: "35 €",
      annualNote: "Matrícula anual orientativa · Consultar condiciones",
    };

    updateData((prev) => ({
      ...prev,
      groups: [...prev.groups, nextGroup],
    }));
    setActiveTab("all");
  };

  const handleRemoveGroup = (groupId: string) => {
    updateData((prev) => ({
      ...prev,
      groups: prev.groups.filter((g) => g.id !== groupId),
    }));
    if (activeTab === groupId) {
      setActiveTab("all");
    }
  };

  return (
    <section
      id="grupos"
      data-component="GroupsSchedule"
      className="relative border-y border-slate-800/80 bg-[#0E1424]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <EditableText
              value={sectionCopy.groupsBadge}
              multiline={false}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, groupsBadge: val },
                }))
              }
            />
            <EditableText
              as="h2"
              multiline={false}
              value={sectionCopy.groupsTitle}
              className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, groupsTitle: val },
                }))
              }
            />
            <EditableText
              as="p"
              value={sectionCopy.groupsDescription}
              className="mt-4 text-base text-slate-400 sm:text-lg"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, groupsDescription: val },
                }))
              }
            />
          </div>

          {editMode && (
            <button
              type="button"
              data-cms-ui="true"
              onClick={handleAddGroup}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
            >
              <Plus className="h-4 w-4" />
              Añadir grupo / horario
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Filtrar grupos de entrenamiento"
          className="mt-9 flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-[#0B0F19]/90 p-2"
        >
          {tabs.map((tab) => {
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
                className={`relative flex flex-col justify-between rounded-3xl border bg-[#131B2E] p-7 transition-all hover:border-emerald-500/50 ${
                  group.featured
                    ? "border-emerald-500/35 shadow-lg shadow-emerald-950/30"
                    : "border-slate-800"
                }`}
              >
                {editMode && (
                  <button
                    type="button"
                    data-cms-ui="true"
                    title="Eliminar grupo"
                    onClick={() => handleRemoveGroup(group.id)}
                    className="absolute top-4 right-4 z-10 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/15 px-2.5 py-1 text-xs font-semibold text-rose-300 hover:bg-rose-500 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                )}

                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <EditableText
                          multiline={false}
                          value={group.ageRange}
                          className="rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-0.5 text-xs font-semibold text-sky-400"
                          onChange={(val) => updateGroup(group.id, { ageRange: val })}
                        />
                        <EditableText
                          multiline={false}
                          value={group.levelTag}
                          className="rounded-full border border-slate-700 bg-[#0B0F19] px-3 py-0.5 text-xs font-medium text-slate-300"
                          onChange={(val) => updateGroup(group.id, { levelTag: val })}
                        />
                      </div>
                      <EditableText
                        as="h3"
                        multiline={false}
                        value={group.name}
                        className="font-display mt-3 text-2xl font-bold text-slate-50"
                        onChange={(val) =>
                          updateGroup(group.id, {
                            name: val,
                            tabLabel: val.replace(/<[^>]+>/g, "").slice(0, 24),
                          })
                        }
                      />
                    </div>

                    <div className={`text-right ${editMode ? "pt-6" : ""}`}>
                      <EditableText
                        multiline={false}
                        value={group.monthlyPrice}
                        className="font-display text-3xl font-black text-emerald-400"
                        onChange={(val) => updateGroup(group.id, { monthlyPrice: val })}
                      />
                      <span className="block text-xs font-medium text-slate-400">/ mes</span>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 rounded-2xl border border-slate-800/90 bg-[#0B0F19]/80 p-4 sm:grid-cols-2">
                    <div className="flex items-start gap-2.5">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                          Días
                        </p>
                        <EditableText
                          as="p"
                          multiline={false}
                          value={group.days}
                          className="text-sm font-semibold text-slate-100"
                          onChange={(val) => updateGroup(group.id, { days: val })}
                        />
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                          Horario
                        </p>
                        <EditableText
                          as="p"
                          multiline={false}
                          value={group.schedule}
                          className="text-sm font-semibold text-slate-100"
                          onChange={(val) => updateGroup(group.id, { schedule: val })}
                        />
                        {(group.extraNote || editMode) && (
                          <EditableText
                            as="p"
                            multiline={false}
                            value={group.extraNote || ""}
                            placeholder="Nota adicional..."
                            className="text-xs font-medium text-emerald-400"
                            onChange={(val) => updateGroup(group.id, { extraNote: val })}
                          />
                        )}
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 sm:col-span-2">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                          Sede de entrenamiento
                        </p>
                        <EditableText
                          as="p"
                          multiline={false}
                          value={group.venue}
                          className="text-sm font-medium text-slate-200"
                          onChange={(val) => updateGroup(group.id, { venue: val })}
                        />
                      </div>
                    </div>
                  </div>

                  <EditableText
                    as="p"
                    value={group.focus}
                    className="mt-5 text-sm leading-relaxed text-slate-400"
                    onChange={(val) => updateGroup(group.id, { focus: val })}
                  />

                  <ul className="mt-4 space-y-2">
                    {group.highlights.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-sm text-slate-300">
                        <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                        <EditableText
                          value={item}
                          multiline={false}
                          onChange={(val) =>
                            updateGroup(group.id, {
                              highlights: group.highlights.map((h, i) => (i === idx ? val : h)),
                            })
                          }
                        />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-col gap-4 border-t border-slate-800/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-1.5 text-xs text-slate-400">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                    <EditableText
                      value={group.annualNote}
                      multiline={false}
                      onChange={(val) => updateGroup(group.id, { annualNote: val })}
                    />
                  </div>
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
