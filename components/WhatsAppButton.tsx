"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useCms } from "./cms/CmsContext";

export function WhatsAppButton() {
  const { data } = useCms();
  const href = `https://wa.me/${data.clubInfo.whatsappNumber}?text=${encodeURIComponent(
    "Hola Just_Badminton, quiero información sobre una clase de prueba en Vitoria-Gasteiz."
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp con Just_Badminton"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.8, duration: 0.3 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-emerald-500 px-4 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/30 ring-2 ring-emerald-300/40 transition-colors hover:bg-emerald-400"
    >
      <MessageCircle className="h-5 w-5 fill-slate-950/15" />
      <span className="hidden sm:inline">WhatsApp</span>
    </motion.a>
  );
}
