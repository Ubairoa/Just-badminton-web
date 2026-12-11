"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Plus, ShieldCheck, Trash2, Trophy } from "lucide-react";
import { FEDERATION_AFFILIATIONS } from "@/data/clubData";
import type { NewsItem } from "@/types/club";
import { useCms } from "./cms/CmsContext";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";

export function NewsCompetition() {
  const { data, editMode, updateData } = useCms();
  const { news, sectionCopy } = data;

  const updateNews = (id: string, patch: Partial<NewsItem>) => {
    updateData((prev) => ({
      ...prev,
      news: prev.news.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const handleAddNews = () => {
    const id = `noticia-${Date.now()}`;
    const newArticle: NewsItem = {
      id,
      category: "Actualidad",
      date: "Nuevo anuncio",
      title: "Nueva noticia de Just_Badminton",
      excerpt:
        "Haz clic aquí en Modo Edición para redactar el resumen y actualizar la imagen destacada.",
      tag: "Novedad Club",
      imageUrl:
        "https://images.unsplash.com/photo-1617696618050-b0fef0c666af?auto=format&fit=crop&w=1200&q=80",
      readTime: "2 min de lectura",
      location: "Vitoria-Gasteiz",
      content: [
        "Crónica completa disponible para los jugadores y familias de Just_Badminton en Vitoria-Gasteiz.",
      ],
      highlights: [
        "Evento oficial de Just_Badminton",
        "Información actualizada para la temporada actual",
      ],
    };

    updateData((prev) => ({
      ...prev,
      news: [newArticle, ...prev.news],
    }));
  };

  const handleRemoveNews = (id: string) => {
    updateData((prev) => ({
      ...prev,
      news: prev.news.filter((item) => item.id !== id),
    }));
  };

  return (
    <section
      id="competicion"
      data-component="NewsCompetition"
      className="relative border-y border-slate-800/80 bg-[#0E1424]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <EditableText
              value={sectionCopy.newsBadge}
              multiline={false}
              className="inline-flex items-center gap-2 rounded-full border border-lime-400/25 bg-lime-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-lime-400 uppercase"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, newsBadge: val },
                }))
              }
            />
            <EditableText
              as="h2"
              multiline={false}
              value={sectionCopy.newsTitle}
              className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, newsTitle: val },
                }))
              }
            />
          </div>

          <div className="flex flex-col items-start gap-3 md:items-end">
            <EditableText
              as="p"
              value={sectionCopy.newsDescription}
              className="max-w-md text-sm text-slate-400 sm:text-base md:text-right"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, newsDescription: val },
                }))
              }
            />
            {editMode && (
              <button
                type="button"
                data-cms-ui="true"
                onClick={handleAddNews}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />
                Añadir noticia
              </button>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {news.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={editMode ? undefined : { y: -5 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] transition-colors hover:border-emerald-500/50"
            >
              {editMode && (
                <button
                  type="button"
                  data-cms-ui="true"
                  title="Eliminar noticia"
                  onClick={() => handleRemoveNews(item.id)}
                  className="absolute top-3 right-3 z-30 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-500/40 bg-[#0B0F19]/90 px-2.5 py-1 text-xs font-semibold text-rose-300 backdrop-blur-md hover:bg-rose-500 hover:text-white"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Eliminar
                </button>
              )}

              <div className="relative h-52 w-full overflow-hidden">
                <EditableImage
                  src={item.imageUrl}
                  alt={item.title}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  aspect="16:9"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  onChange={(url) => updateNews(item.id, { imageUrl: url })}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131B2E] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 z-10">
                  <EditableText
                    multiline={false}
                    value={item.category}
                    className="rounded-full bg-[#0B0F19]/85 px-3 py-1 text-xs font-semibold text-emerald-400 backdrop-blur-md"
                    onChange={(val) => updateNews(item.id, { category: val })}
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-sky-400" />
                    <EditableText
                      multiline={false}
                      value={item.date}
                      onChange={(val) => updateNews(item.id, { date: val })}
                    />
                  </span>
                  <EditableText
                    multiline={false}
                    value={item.tag}
                    className="rounded-full border border-slate-700 bg-[#0B0F19] px-2.5 py-0.5 font-medium text-sky-300"
                    onChange={(val) => updateNews(item.id, { tag: val })}
                  />
                </div>

                <EditableText
                  as="h3"
                  multiline={false}
                  value={item.title}
                  className="font-display mt-3 text-xl font-bold leading-snug text-slate-50 transition-colors group-hover:text-emerald-300"
                  onChange={(val) => updateNews(item.id, { title: val })}
                />
                <EditableText
                  as="p"
                  value={item.excerpt}
                  className="mt-3 flex-1 text-sm leading-relaxed text-slate-400"
                  onChange={(val) => updateNews(item.id, { excerpt: val })}
                />

                <a
                  href={`/actualidad/${item.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-4 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <span>Leer noticia completa</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </motion.article>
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
