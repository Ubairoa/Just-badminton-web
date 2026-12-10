"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, Clock, ExternalLink, Map, MapPin, Navigation } from "lucide-react";
import { VENUE_MAP_POINTS, VENUES } from "@/data/clubData";

export function Venues() {
  const [selectedMapId, setSelectedMapId] = useState<string>(VENUE_MAP_POINTS[0].id);
  const activePoint =
    VENUE_MAP_POINTS.find((point) => point.id === selectedMapId) ?? VENUE_MAP_POINTS[0];

  const handleSelectMapPoint = (pointId: string) => {
    setSelectedMapId(pointId);
    const mapEl = document.getElementById("mapa-sedes");
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  return (
    <section id="instalaciones" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-sky-400 uppercase">
            Instalaciones en Vitoria-Gasteiz
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
            Donde entrenamos y competimos
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Pistas indoor reglamentarias en el Polideportivo Aranalde y en los Centros Cívicos de
            Ariznabarra y Salburua para entrenar cómodamente en Vitoria-Gasteiz.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {VENUES.map((venue, index) => (
            <motion.article
              key={venue.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] transition-colors hover:border-emerald-500/40"
            >
              <div className="relative h-60 w-full overflow-hidden">
                <Image
                  src={venue.imageUrl}
                  alt={venue.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131B2E] via-[#131B2E]/35 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="rounded-full bg-[#0B0F19]/85 px-3 py-1 text-xs font-semibold text-emerald-400 backdrop-blur-md">
                    {venue.badge}
                  </span>
                  <span className="rounded-full bg-[#0B0F19]/85 px-3 py-1 text-xs font-medium text-sky-300 backdrop-blur-md">
                    {venue.courtsInfo}
                  </span>
                </div>
                <div className="absolute right-4 bottom-4 left-4">
                  <h3 className="font-display text-2xl font-bold text-slate-50">{venue.name}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-300">
                    <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{venue.address}</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-sm leading-relaxed text-slate-400">{venue.description}</p>

                <div className="mt-5 space-y-2.5 rounded-2xl border border-emerald-500/25 bg-[#0B0F19]/85 p-4">
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-emerald-400 uppercase">
                    <Clock className="h-3.5 w-3.5" />
                    <span>Horarios en esta sede</span>
                  </div>
                  <div className="space-y-2">
                    {venue.scheduleDetails.map((detail) => (
                      <div
                        key={detail.place}
                        className="flex flex-wrap items-baseline justify-between gap-2 text-sm"
                      >
                        <span className="font-semibold text-slate-200">{detail.place}</span>
                        <span className="font-medium text-lime-300">{detail.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-slate-800/80 bg-[#0B0F19]/65 px-4 py-3">
                  <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Grupos en esta sede
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-200">{venue.groupsHosted}</p>
                </div>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {venue.amenities.map((amenity) => (
                    <li key={amenity} className="flex items-start gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-5">
                  {venue.id === "centros-civicos" ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleSelectMapPoint("ariznabarra")}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                          selectedMapId === "ariznabarra"
                            ? "border-emerald-500 bg-emerald-500 text-slate-950"
                            : "border-slate-700 bg-[#0B0F19] text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
                        }`}
                      >
                        <Map className="h-4 w-4" />
                        Mapa Ariznabarra
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectMapPoint("salburua")}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
                          selectedMapId === "salburua"
                            ? "border-emerald-500 bg-emerald-500 text-slate-950"
                            : "border-slate-700 bg-[#0B0F19] text-slate-200 hover:border-emerald-500/50 hover:text-emerald-300"
                        }`}
                      >
                        <Map className="h-4 w-4" />
                        Mapa Salburua
                      </button>
                    </>
                  ) : (
                    <>
                      <a
                        href={venue.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                      >
                        <Navigation className="h-4 w-4" />
                        Cómo llegar en Google Maps
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleSelectMapPoint(venue.defaultMapPointId)}
                        className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                          selectedMapId === venue.defaultMapPointId
                            ? "border-sky-400/60 bg-sky-400/15 text-sky-300"
                            : "border-slate-700 bg-[#0B0F19] text-slate-300 hover:border-slate-600 hover:text-slate-100"
                        }`}
                      >
                        <Map className="h-4 w-4" />
                        Ver en mapa
                      </button>
                    </>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          id="mapa-sedes"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E]"
        >
          <div className="flex flex-col gap-4 border-b border-slate-800 px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-slate-50">{activePoint.name}</p>
                <p className="text-xs text-slate-400">{activePoint.address}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{activePoint.schedule}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {VENUE_MAP_POINTS.map((point) => (
                <button
                  key={point.id}
                  type="button"
                  onClick={() => setSelectedMapId(point.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedMapId === point.id
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-[#0B0F19] text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {point.label}
                </button>
              ))}

              <a
                href={activePoint.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F19] px-3 py-2 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/60 hover:text-sky-200"
              >
                Abrir Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="relative h-72 w-full bg-[#0B0F19] sm:h-80">
            <iframe
              key={activePoint.id}
              title={`Mapa de ${activePoint.name}`}
              src={`https://maps.google.com/maps?q=${activePoint.embedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0 opacity-90 contrast-110 invert-[0.9] hue-rotate-180"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
