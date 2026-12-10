"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, ShieldCheck, Trophy } from "lucide-react";
import { FEDERATION_AFFILIATIONS, NEWS_ITEMS } from "@/data/clubData";

export function NewsCompetition() {
  return (
    <section
      id="competicion"
      className="relative border-y border-slate-800/80 bg-[#0E1424]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/25 bg-lime-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-lime-400 uppercase">
              Actualidad y Competición
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl">
              Torneos, noticias y circuito federado
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400 sm:text-base">
            Pulsa en cualquier noticia o evento para abrir la crónica completa en una pestaña nueva.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {NEWS_ITEMS.map((item, index) => (
            <motion.a
              key={item.id}
              href={`/actualidad/${item.id}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] transition-colors hover:border-emerald-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#131B2E] via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="rounded-full bg-[#0B0F19]/85 px-3 py-1 text-xs font-semibold text-emerald-400 backdrop-blur-md">
                    {item.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    {item.date}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-[#0B0F19] px-2.5 py-0.5 font-medium text-sky-300">
                    {item.tag}
                  </span>
                </div>

                <h3 className="font-display mt-3 text-xl font-bold leading-snug text-slate-50 transition-colors group-hover:text-emerald-300">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{item.excerpt}</p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-sm font-semibold text-emerald-400">
                  <span>Leer noticia completa</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mt-12 overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-r from-[#131B2E] via-[#132238] to-[#131B2E] p-7 sm:p-9"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                Club Oficialmente Afiliado
              </div>
              <h3 className="font-display mt-3 text-2xl font-extrabold text-slate-50 sm:text-3xl">
                Competición oficial avalada por FVB y FESBA
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                Tramitamos licencias federativas, inscripciones a torneos oficiales y seguimiento de
                ranking territorial y nacional para todos nuestros jugadores.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {FEDERATION_AFFILIATIONS.map((fed) => (
                <div
                  key={fed.code}
                  className="rounded-2xl border border-slate-800 bg-[#0B0F19]/85 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xl font-black tracking-wide text-emerald-400">
                      {fed.code}
                    </span>
                    <Trophy className="h-5 w-5 text-sky-400" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-slate-100">{fed.name}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{fed.description}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
