"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Map, MapPin, Navigation } from "lucide-react";
import { VENUES } from "@/data/clubData";

export function Venues() {
  const [selectedMapId, setSelectedMapId] = useState<string>(VENUES[0].id);
  const activeVenue = VENUES.find((venue) => venue.id === selectedMapId) ?? VENUES[0];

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
            Pistas indoor reglamentarias y red de Centros Cívicos municipales repartidos por
            Vitoria-Gasteiz para que entrenar te resulte cómodo todo el curso.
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
              className="group overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] transition-colors hover:border-emerald-500/40"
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

              <div className="p-7">
                <p className="text-sm leading-relaxed text-slate-400">{venue.description}</p>

                <div className="mt-5 rounded-2xl border border-slate-800/80 bg-[#0B0F19]/75 px-4 py-3">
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

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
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
                    onClick={() => setSelectedMapId(venue.id)}
                    className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                      selectedMapId === venue.id
                        ? "border-sky-400/60 bg-sky-400/15 text-sky-300"
                        : "border-slate-700 bg-[#0B0F19] text-slate-300 hover:border-slate-600 hover:text-slate-100"
                    }`}
                  >
                    <Map className="h-4 w-4" />
                    Ver en mapa
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-slate-50">{activeVenue.name}</p>
                <p className="text-xs text-slate-400">{activeVenue.address}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {VENUES.map((venue) => (
                <button
                  key={venue.id}
                  type="button"
                  onClick={() => setSelectedMapId(venue.id)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    selectedMapId === venue.id
                      ? "bg-emerald-500 text-slate-950"
                      : "bg-[#0B0F19] text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {venue.id === "aranalde" ? "Polideportivo Aranalde" : "Centros Cívicos"}
                </button>
              ))}
            </div>
          </div>

          <div className="relative h-72 w-full bg-[#0B0F19] sm:h-80">
            <iframe
              title={`Mapa de ${activeVenue.name}`}
              src={`https://maps.google.com/maps?q=${activeVenue.embedQuery}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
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
