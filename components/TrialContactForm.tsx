"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { PLAYER_LEVELS } from "@/data/clubData";
import type { PlayerLevel, TrialFormData } from "@/types/club";
import { useCms } from "./cms/CmsContext";
import { EditableText } from "./cms/EditableText";

interface TrialContactFormProps {
  preselectedGroupId?: string;
}

type FormErrors = Partial<Record<keyof TrialFormData, string>>;

const INITIAL_FORM: TrialFormData = {
  fullName: "",
  birthYearOrAge: "",
  phone: "",
  email: "",
  level: "",
  groupId: "",
  message: "",
};

export function TrialContactForm({ preselectedGroupId }: TrialContactFormProps) {
  const { data, updateData } = useCms();
  const { clubInfo, groups, sectionCopy } = data;
  const [formData, setFormData] = useState<TrialFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedGroupId) {
      setFormData((prev) => ({ ...prev, groupId: preselectedGroupId }));
      setSubmitted(false);
    }
  }, [preselectedGroupId]);

  const validate = (form: TrialFormData): FormErrors => {
    const nextErrors: FormErrors = {};

    if (form.fullName.trim().length < 3) {
      nextErrors.fullName = "Introduce tu nombre y apellidos.";
    }

    if (!form.birthYearOrAge.trim()) {
      nextErrors.birthYearOrAge = "Indica edad o año de nacimiento.";
    }

    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 9) {
      nextErrors.phone = "Introduce un teléfono / WhatsApp válido (mín. 9 dígitos).";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Introduce un correo electrónico válido.";
    }

    if (!form.level) {
      nextErrors.level = "Selecciona tu nivel actual.";
    }

    if (!form.groupId) {
      nextErrors.groupId = "Selecciona el grupo que te interesa.";
    }

    return nextErrors;
  };

  const handleChange = <K extends keyof TrialFormData>(field: K, value: TrialFormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setSubmitted(false);
  };

  const selectedGroup = groups.find((g) => g.id === formData.groupId);
  const whatsappText = encodeURIComponent(
    `Hola Just_Badminton, me gustaría solicitar una clase de prueba${
      selectedGroup ? ` para el grupo ${selectedGroup.name.replace(/<[^>]+>/g, "")}` : ""
    }.`
  );

  return (
    <section
      id="contacto"
      data-component="TrialContactForm"
      className="relative border-y border-slate-800/80 bg-[#0E1424]/70 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <EditableText
              value={sectionCopy.contactBadge}
              multiline={false}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, contactBadge: val },
                }))
              }
            />
            <EditableText
              as="h2"
              multiline={false}
              value={sectionCopy.contactTitle}
              className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, contactTitle: val },
                }))
              }
            />
            <EditableText
              as="p"
              value={sectionCopy.contactDescription}
              className="mt-4 text-base leading-relaxed text-slate-400"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, contactDescription: val },
                }))
              }
            />

            <div className="mt-8 space-y-4">
              <a
                href={`https://wa.me/${clubInfo.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-emerald-500/30 bg-[#131B2E] p-4 transition-all hover:border-emerald-400 hover:bg-[#172138]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                    WhatsApp Directo
                  </p>
                  <p className="text-sm font-semibold text-slate-100">{clubInfo.phoneDisplay}</p>
                </div>
              </a>

              <a
                href={`mailto:${clubInfo.email}`}
                className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-[#131B2E] p-4 transition-all hover:border-sky-400/50 hover:bg-[#172138]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-sky-400 uppercase">
                    Correo del Club
                  </p>
                  <p className="text-sm font-semibold text-slate-100">{clubInfo.email}</p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-[#131B2E]/60 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-lime-400/15 text-lime-400">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    Respuesta rápida
                  </p>
                  <p className="text-sm text-slate-300">
                    Confirmación en menos de <strong className="text-slate-100">24 horas</strong>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl border border-slate-800 bg-[#131B2E] p-6 shadow-2xl shadow-black/30 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/40">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="font-display mt-5 text-2xl font-bold text-slate-50">
                    ¡Solicitud recibida, {formData.fullName.split(" ")[0]}!
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
                    El cuerpo técnico de{" "}
                    <strong className="text-emerald-400">Just_Badminton</strong> se pondrá en
                    contacto contigo en menos de 24 horas para confirmar tu clase de prueba en{" "}
                    <strong className="text-slate-100">
                      {selectedGroup?.name.replace(/<[^>]+>/g, "") ?? "el grupo seleccionado"}
                    </strong>
                    .
                  </p>

                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a
                      href={`https://wa.me/${clubInfo.whatsappNumber}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-emerald-400"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Escribir por WhatsApp ahora
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="cursor-pointer rounded-xl border border-slate-700 bg-[#0B0F19] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600"
                    >
                      Enviar otra solicitud
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-sm font-medium text-slate-200"
                      >
                        Nombre y apellidos *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        autoComplete="name"
                        placeholder="Ej. Ane Etxebarria López"
                        value={formData.fullName}
                        onChange={(e) => handleChange("fullName", e.target.value)}
                        className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-400 ${
                          errors.fullName ? "border-rose-500" : "border-slate-800"
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-rose-400">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="birthYearOrAge"
                        className="mb-1.5 block text-sm font-medium text-slate-200"
                      >
                        Edad / Año de nacimiento *
                      </label>
                      <input
                        id="birthYearOrAge"
                        type="text"
                        placeholder="Ej. 14 años o 2012"
                        value={formData.birthYearOrAge}
                        onChange={(e) => handleChange("birthYearOrAge", e.target.value)}
                        className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-400 ${
                          errors.birthYearOrAge ? "border-rose-500" : "border-slate-800"
                        }`}
                      />
                      {errors.birthYearOrAge && (
                        <p className="mt-1 text-xs text-rose-400">{errors.birthYearOrAge}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-sm font-medium text-slate-200"
                      >
                        Teléfono (WhatsApp) *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="Ej. 600 123 456"
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-400 ${
                          errors.phone ? "border-rose-500" : "border-slate-800"
                        }`}
                      />
                      {errors.phone && <p className="mt-1 text-xs text-rose-400">{errors.phone}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-medium text-slate-200"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="tu@email.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-400 ${
                          errors.email ? "border-rose-500" : "border-slate-800"
                        }`}
                      />
                      {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="level"
                        className="mb-1.5 block text-sm font-medium text-slate-200"
                      >
                        Nivel actual *
                      </label>
                      <select
                        id="level"
                        value={formData.level}
                        onChange={(e) => handleChange("level", e.target.value as PlayerLevel | "")}
                        className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-slate-100 outline-none transition-colors focus:border-emerald-400 ${
                          errors.level ? "border-rose-500" : "border-slate-800"
                        }`}
                      >
                        <option value="" className="bg-[#0B0F19] text-slate-400">
                          Selecciona tu nivel
                        </option>
                        {PLAYER_LEVELS.map((level) => (
                          <option key={level} value={level} className="bg-[#0B0F19] text-slate-100">
                            {level}
                          </option>
                        ))}
                      </select>
                      {errors.level && <p className="mt-1 text-xs text-rose-400">{errors.level}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="groupId"
                        className="mb-1.5 block text-sm font-medium text-slate-200"
                      >
                        Grupo de interés *
                      </label>
                      <select
                        id="groupId"
                        value={formData.groupId}
                        onChange={(e) => handleChange("groupId", e.target.value)}
                        className={`w-full rounded-xl border bg-[#0B0F19] px-4 py-3 text-sm text-slate-100 outline-none transition-colors focus:border-emerald-400 ${
                          errors.groupId ? "border-rose-500" : "border-slate-800"
                        }`}
                      >
                        <option value="" className="bg-[#0B0F19] text-slate-400">
                          Elige un grupo
                        </option>
                        {groups.map((group) => (
                          <option
                            key={group.id}
                            value={group.id}
                            className="bg-[#0B0F19] text-slate-100"
                          >
                            {group.name.replace(/<[^>]+>/g, "")} ({group.ageRange.replace(/<[^>]+>/g, "")})
                          </option>
                        ))}
                      </select>
                      {errors.groupId && (
                        <p className="mt-1 text-xs text-rose-400">{errors.groupId}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-sm font-medium text-slate-200"
                    >
                      Mensaje opcional
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Cuéntanos disponibilidad, si necesitas préstamo de raqueta o cualquier duda..."
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      className="w-full resize-none rounded-xl border border-slate-800 bg-[#0B0F19] px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none transition-colors focus:border-emerald-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-4 text-base font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 active:scale-[0.99]"
                  >
                    Solicitar clase de prueba gratuita
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
