"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, HelpCircle, Plus, Trash2 } from "lucide-react";
import { useCms } from "./cms/CmsContext";
import { EditableText } from "./cms/EditableText";

export function FaqSection() {
  const { data, editMode, updateData } = useCms();
  const { faqs, sectionCopy } = data;
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  const handleAddFaq = () => {
    const newId = `faq-${Date.now()}`;
    updateData((prev) => ({
      ...prev,
      faqs: [
        ...prev.faqs,
        {
          id: newId,
          question: "¿Nueva pregunta frecuente?",
          answer: "Escribe aquí la respuesta detallada para jugadores y familias.",
        },
      ],
    }));
    setOpenId(newId);
  };

  const handleRemoveFaq = (id: string) => {
    updateData((prev) => ({
      ...prev,
      faqs: prev.faqs.filter((item) => item.id !== id),
    }));
    if (openId === id) {
      setOpenId(null);
    }
  };

  return (
    <section id="faq" data-component="FaqSection" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-sky-400 uppercase">
            <HelpCircle className="h-3.5 w-3.5" />
            <EditableText
              multiline={false}
              value={sectionCopy.faqBadge}
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, faqBadge: val },
                }))
              }
            />
          </span>
          <EditableText
            as="h2"
            multiline={false}
            value={sectionCopy.faqTitle}
            className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-4xl"
            onChange={(val) =>
              updateData((prev) => ({
                ...prev,
                sectionCopy: { ...prev.sectionCopy, faqTitle: val },
              }))
            }
          />

          {editMode && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                data-cms-ui="true"
                onClick={handleAddFaq}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />
                Añadir pregunta frecuente
              </button>
            </div>
          )}
        </div>

        <div className="mt-10 space-y-3.5">
          {faqs.map((item) => {
            const isOpen = editMode || openId === item.id;
            return (
              <div
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-emerald-500/45 bg-[#131B2E]"
                    : "border-slate-800 bg-[#131B2E]/75 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between gap-3 px-6 py-5">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex flex-1 cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <EditableText
                      multiline={false}
                      value={item.question}
                      className="font-display text-base font-bold text-slate-100 sm:text-lg"
                      onChange={(val) =>
                        updateData((prev) => ({
                          ...prev,
                          faqs: prev.faqs.map((f) =>
                            f.id === item.id ? { ...f, question: val } : f
                          ),
                        }))
                      }
                    />
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-emerald-400 transition-transform duration-250 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {editMode && (
                    <button
                      type="button"
                      data-cms-ui="true"
                      title="Eliminar pregunta"
                      onClick={() => handleRemoveFaq(item.id)}
                      className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-300 hover:bg-rose-500 hover:text-white"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-slate-800/80 px-6 pt-4 pb-5 text-sm leading-relaxed text-slate-400 sm:text-base">
                        <EditableText
                          as="div"
                          value={item.answer}
                          onChange={(val) =>
                            updateData((prev) => ({
                              ...prev,
                              faqs: prev.faqs.map((f) =>
                                f.id === item.id ? { ...f, answer: val } : f
                              ),
                            }))
                          }
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
