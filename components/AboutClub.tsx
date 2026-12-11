"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, HeartHandshake, Sprout, Zap } from "lucide-react";
import type { ClubPillar } from "@/types/club";
import { useCms } from "./cms/CmsContext";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";

function PillarIcon({ icon, accent }: { icon: ClubPillar["icon"]; accent: ClubPillar["accent"] }) {
  const colorClass =
    accent === "emerald"
      ? "text-emerald-400"
      : accent === "lime"
        ? "text-lime-400"
        : "text-sky-400";

  switch (icon) {
    case "sprout":
      return <Sprout className={`h-6 w-6 ${colorClass}`} />;
    case "zap":
      return <Zap className={`h-6 w-6 ${colorClass}`} />;
    case "heart":
      return <HeartHandshake className={`h-6 w-6 ${colorClass}`} />;
  }
}

export function AboutClub() {
  const { data, updateData } = useCms();
  const { about, pillars, clubInfo } = data;

  return (
    <section id="el-club" data-component="AboutClub" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <EditableText
              value={about.badge}
              multiline={false}
              className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-sky-400 uppercase"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  about: { ...prev.about, badge: val },
                }))
              }
            />
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
              <EditableText
                value={about.headingStart}
                multiline={false}
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    about: { ...prev.about, headingStart: val },
                  }))
                }
              />{" "}
              <EditableText
                value={about.headingHighlight}
                multiline={false}
                className="text-emerald-400"
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    about: { ...prev.about, headingHighlight: val },
                  }))
                }
              />
            </h2>
            <EditableText
              as="p"
              value={about.description}
              className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  about: { ...prev.about, description: val },
                }))
              }
            />

            <div className="mt-7 flex flex-wrap gap-2.5">
              {about.values.map((value, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-800 bg-[#131B2E] px-4 py-2 text-sm font-medium text-slate-200"
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <EditableText
                    value={value}
                    multiline={false}
                    onChange={(val) =>
                      updateData((prev) => ({
                        ...prev,
                        about: {
                          ...prev.about,
                          values: prev.about.values.map((v, i) => (i === idx ? val : v)),
                        },
                      }))
                    }
                  />
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] p-2.5 shadow-2xl shadow-black/40">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <EditableImage
                  src={clubInfo.clubImageUrl}
                  alt="Equipamiento y pista de bádminton en Just_Badminton"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  aspect="4:3"
                  className="object-cover"
                  onChange={(url) =>
                    updateData((prev) => ({
                      ...prev,
                      clubInfo: { ...prev.clubInfo, clubImageUrl: url },
                    }))
                  }
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4">
                  <div>
                    <EditableText
                      as="p"
                      multiline={false}
                      value={about.photoLabel}
                      className="text-xs font-semibold tracking-wider text-emerald-400 uppercase"
                      onChange={(val) =>
                        updateData((prev) => ({
                          ...prev,
                          about: { ...prev.about, photoLabel: val },
                        }))
                      }
                    />
                    <EditableText
                      as="p"
                      multiline={false}
                      value={about.photoCaption}
                      className="font-display text-lg font-bold text-slate-50"
                      onChange={(val) =>
                        updateData((prev) => ({
                          ...prev,
                          about: { ...prev.about, photoCaption: val },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col rounded-3xl border border-slate-800 bg-[#131B2E] p-7 transition-colors hover:border-emerald-500/40"
            >
              <div className="mb-5 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-800 bg-[#0B0F19] transition-colors group-hover:border-emerald-500/40">
                  <PillarIcon icon={pillar.icon} accent={pillar.accent} />
                </div>
                <span className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  0{index + 1}
                </span>
              </div>

              <EditableText
                as="p"
                multiline={false}
                value={pillar.subtitle}
                className="text-xs font-semibold tracking-wider text-sky-400 uppercase"
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    pillars: prev.pillars.map((p) =>
                      p.id === pillar.id ? { ...p, subtitle: val } : p
                    ),
                  }))
                }
              />
              <EditableText
                as="h3"
                multiline={false}
                value={pillar.title}
                className="font-display mt-1.5 text-xl font-bold text-slate-50"
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    pillars: prev.pillars.map((p) =>
                      p.id === pillar.id ? { ...p, title: val } : p
                    ),
                  }))
                }
              />
              <EditableText
                as="p"
                value={pillar.description}
                className="mt-3 text-sm leading-relaxed text-slate-400"
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    pillars: prev.pillars.map((p) =>
                      p.id === pillar.id ? { ...p, description: val } : p
                    ),
                  }))
                }
              />

              <ul className="mt-6 space-y-2.5 border-t border-slate-800/80 pt-5">
                {pillar.highlights.map((item, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <EditableText
                      value={item}
                      multiline={false}
                      onChange={(val) =>
                        updateData((prev) => ({
                          ...prev,
                          pillars: prev.pillars.map((p) =>
                            p.id === pillar.id
                              ? {
                                  ...p,
                                  highlights: p.highlights.map((h, i) => (i === hIdx ? val : h)),
                                }
                              : p
                          ),
                        }))
                      }
                    />
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
