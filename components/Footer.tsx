"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, X } from "lucide-react";
import { NAV_LINKS } from "@/data/clubData";
import { useCms } from "./cms/CmsContext";
import { EditableText } from "./cms/EditableText";
import { Logo } from "./Logo";

type LegalDoc = "aviso" | "privacidad" | null;

export function Footer() {
  const { data, editMode, updateData } = useCms();
  const { clubInfo, sponsors, sectionCopy } = data;
  const [legalDoc, setLegalDoc] = useState<LegalDoc>(null);

  return (
    <footer
      data-component="Footer"
      className="border-t border-slate-800 bg-[#080C15] pt-16 pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-800/90 bg-[#131B2E]/60 p-6">
          <p className="text-center text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">
            Instituciones, Federación y Colaboradores
          </p>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {sponsors.map((sponsor) => (
              <div
                key={sponsor.id}
                className="flex flex-col items-center justify-center rounded-xl border border-slate-800 bg-[#0B0F19]/80 px-4 py-4 text-center transition-colors hover:border-emerald-500/35"
              >
                <span className="font-display text-lg font-black tracking-wider text-emerald-400">
                  {sponsor.shortCode}
                </span>
                <span className="mt-1 text-xs font-semibold text-slate-200">{sponsor.name}</span>
                <span className="mt-0.5 text-[11px] text-slate-500">{sponsor.role}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo
              logoImageUrl={clubInfo.logoImageUrl}
              editable={editMode}
              onChangeLogo={(url) =>
                updateData((prev) => ({
                  ...prev,
                  clubInfo: { ...prev.clubInfo, logoImageUrl: url },
                }))
              }
            />
            <EditableText
              as="p"
              value={sectionCopy.footerDescription}
              className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, footerDescription: val },
                }))
              }
            />
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-300">
              <MapPin className="h-4 w-4 text-emerald-400" />
              Vitoria-Gasteiz, Álava · Aranalde, C.C. Ariznabarra y C.C. Salburua
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold tracking-wider text-slate-200 uppercase">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-bold tracking-wider text-slate-200 uppercase">
              Contacto y Redes
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={clubInfo.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-slate-300 transition-colors hover:text-emerald-400"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-4 w-4 text-emerald-400"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>{clubInfo.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clubInfo.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-slate-300 transition-colors hover:text-sky-400"
                >
                  <Mail className="h-4 w-4 text-sky-400" />
                  <span>{clubInfo.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-7 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Club Deportivo {clubInfo.name} Vitoria-Gasteiz. Todos los
            derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalDoc("aviso")}
              className="cursor-pointer transition-colors hover:text-slate-200"
            >
              Aviso Legal
            </button>
            <button
              type="button"
              onClick={() => setLegalDoc("privacidad")}
              className="cursor-pointer transition-colors hover:text-slate-200"
            >
              Política de Privacidad
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {legalDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalDoc(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl border border-slate-800 bg-[#131B2E] p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Cerrar ventana legal"
                className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-[#0B0F19] text-slate-300 hover:text-slate-50"
              >
                <X className="h-4 w-4" />
              </button>

              <h3 className="font-display text-xl font-bold text-slate-50">
                {legalDoc === "aviso" ? "Aviso Legal" : "Política de Privacidad"}
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                {legalDoc === "aviso" ? (
                  <>
                    <p>
                      Sitio web oficial del Club Deportivo <strong>{clubInfo.name}</strong>,
                      entidad deportiva sin ánimo de lucro con sede en Vitoria-Gasteiz (Álava).
                    </p>
                    <p>
                      Para cualquier consulta administrativa, deportiva o de patrocinio puedes
                      escribirnos a{" "}
                      <a href={`mailto:${clubInfo.email}`} className="text-emerald-400 underline">
                        {clubInfo.email}
                      </a>
                      .
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Los datos facilitados en el formulario de solicitud de clase de prueba se
                      utilizan exclusivamente para coordinar tu asistencia a pista e informarte
                      sobre grupos, horarios y trámites federativos del club.
                    </p>
                    <p>
                      No cedemos tus datos a terceros salvo obligación legal o tramitación de
                      licencia deportiva solicitada por el jugador ante la FVB / FESBA. Puedes
                      solicitar su rectificación o supresión escribiendo a{" "}
                      <a href={`mailto:${clubInfo.email}`} className="text-emerald-400 underline">
                        {clubInfo.email}
                      </a>
                      .
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
