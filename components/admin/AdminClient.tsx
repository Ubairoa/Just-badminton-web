"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Crosshair,
  Database,
  ExternalLink,
  GitBranch,
  Loader2,
  Lock,
  LogOut,
  Pencil,
  RotateCcw,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import type { CmsData, StorageBackend } from "@/types/cms";

interface AdminClientProps {
  initialAuthenticated: boolean;
  initialUsername?: string;
  initialData: CmsData;
  storageBackend: StorageBackend;
  githubConfigured: boolean;
  isProduction: boolean;
}

const BACKEND_LABELS: Record<StorageBackend, string> = {
  supabase: "Supabase Database + Storage",
  "vercel-kv": "Vercel KV / Upstash Redis",
  "vercel-blob": "Vercel Blob",
  "local-json": "Archivo local (data/cms-overrides.json)",
};

export function AdminClient({
  initialAuthenticated,
  initialUsername,
  initialData,
  storageBackend,
  githubConfigured,
  isProduction,
}: AdminClientProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [usernameLabel, setUsernameLabel] = useState(initialUsername || "");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [cmsData, setCmsData] = useState<CmsData>(initialData);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setAuthError("");
    setLoggingIn(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const json = (await res.json()) as {
        authenticated?: boolean;
        username?: string;
        error?: string;
      };

      if (!res.ok || !json.authenticated) {
        setAuthError(json.error || "Credenciales incorrectas.");
        return;
      }

      setAuthenticated(true);
      setUsernameLabel(json.username || username);
      setPassword("");
    } catch {
      setAuthError("Error de conexión con el servidor.");
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setUsernameLabel("");
    setUsername("");
    setPassword("");
  };

  const handleSaveClubInfo = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/cms/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: cmsData }),
      });
      const json = (await res.json()) as { ok?: boolean; data?: CmsData; error?: string };
      if (!res.ok || !json.ok || !json.data) {
        throw new Error(json.error || "No se pudo guardar.");
      }
      setCmsData(json.data);
      setStatusMessage({
        type: "success",
        text: "Datos del club actualizados en vivo sin necesidad de redeploy.",
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Error al guardar.",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleResetDefaults = async () => {
    const confirmed = window.confirm(
      "¿Restablecer todo el contenido del CMS a los valores originales del club?"
    );
    if (!confirmed) return;

    setResetting(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/cms/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reset: true }),
      });
      const json = (await res.json()) as { ok?: boolean; data?: CmsData; error?: string };
      if (!res.ok || !json.ok || !json.data) {
        throw new Error(json.error || "No se pudo restablecer.");
      }
      setCmsData(json.data);
      setStatusMessage({
        type: "success",
        text: "Contenido restablecido a los valores originales.",
      });
    } catch (error) {
      setStatusMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Error al restablecer.",
      });
    } finally {
      setResetting(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0F19] px-4 py-12 text-slate-50">
        <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-[#131B2E] p-7 shadow-2xl shadow-black/50 sm:p-9">
          <div className="flex flex-col items-center text-center">
            <Logo logoImageUrl={cmsData.clubInfo.logoImageUrl} />
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Acceso Restringido · CMS & Dev
            </span>
            <h1 className="font-display mt-3 text-2xl font-extrabold text-slate-50">
              Panel de Administración
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              Inicia sesión con tu usuario y contraseña para activar el modo edición en vivo y el
              inspector visual.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-7 space-y-4">
            <div>
              <label
                htmlFor="admin-username"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
              >
                Usuario
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="admin-username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Tu usuario de administrador"
                  className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] py-3 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-slate-300 uppercase"
              >
                Contraseña
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] py-3 pr-4 pl-10 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            {authError && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-50"
            >
              {loggingIn ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verificando sesión...
                </>
              ) : (
                "Entrar al panel"
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-emerald-400"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver a la web pública
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-50">
      <header className="border-b border-slate-800 bg-[#0B0F19]/90 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Logo logoImageUrl={cmsData.clubInfo.logoImageUrl} />
            </Link>
            <span className="rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
              Admin: {usernameLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#131B2E] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500"
            >
              Ver web
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" />
              Cerrar sesión de administrador
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-slate-50">
            Centro de Control · Just_Badminton
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Edita textos, horarios, fotos y noticias directamente sobre la página sin hacer deploy,
            o apunta elementos en el Inspector Visual para enviar tareas a Antigravity / GitHub.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Link
            href="/?edit=1"
            className="group flex flex-col justify-between rounded-3xl border border-emerald-500/40 bg-gradient-to-br from-[#131B2E] to-[#112627] p-7 transition-all hover:border-emerald-400"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <Pencil className="h-6 w-6" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-bold text-slate-50">
                Modo Edición en Vivo (CMS)
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Haz clic sobre cualquier título, texto, precio, horario, noticia, FAQ o imagen de
                la web para editarlo al instante y publicar sin git push.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-emerald-400 group-hover:translate-x-1 transition-transform">
              Abrir web en Modo Edición →
            </span>
          </Link>

          <Link
            href="/?inspect=1"
            className="group flex flex-col justify-between rounded-3xl border border-sky-400/40 bg-gradient-to-br from-[#131B2E] to-[#102236] p-7 transition-all hover:border-sky-400"
          >
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-400/15 text-sky-400">
                <Crosshair className="h-6 w-6" />
              </div>
              <h2 className="font-display mt-4 text-2xl font-bold text-slate-50">
                🎯 Apuntar y Pedir Cambio (Dev Prompt)
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Activa el inspector sobre la web, señala cualquier componente y envía instrucciones
                estructurales directamente a `.antigravity/pending-tasks.md` y GitHub.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-sky-400 group-hover:translate-x-1 transition-transform">
              Abrir web en Modo Inspector →
            </span>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-[#131B2E] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase">
              <Database className="h-4 w-4" />
              Almacenamiento CMS
            </div>
            <p className="mt-2 text-sm font-bold text-slate-100">
              {BACKEND_LABELS[storageBackend]}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {isProduction && storageBackend === "local-json"
                ? "Añade Vercel KV, Vercel Blob o Supabase en las env vars de Vercel para guardar en producción."
                : "Listo para persistir cambios en vivo."}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#131B2E] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase">
              <GitBranch className="h-4 w-4" />
              Sincronización GitHub
            </div>
            <p className="mt-2 text-sm font-bold text-slate-100">
              {isProduction
                ? githubConfigured
                  ? "GitHub REST API activa"
                  : "Falta GITHUB_TOKEN en Vercel"
                : "Git local automático (localhost)"}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Destino: `.antigravity/pending-tasks.md` {isProduction ? "+ Issue antigravity-task" : "+ commit & push"}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#131B2E] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold text-lime-400 uppercase">
              <CheckCircle2 className="h-4 w-4" />
              Contenido actual
            </div>
            <p className="mt-2 text-sm font-bold text-slate-100">
              {cmsData.groups.length} grupos · {cmsData.news.length} noticias ·{" "}
              {cmsData.gallery.length} fotos · {cmsData.faqs.length} FAQs
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {cmsData.updatedAt
                ? `Último guardado: ${new Date(cmsData.updatedAt).toLocaleString("es-ES")}`
                : "Usando configuración base del club"}
            </p>
          </div>
        </div>

        <section className="rounded-3xl border border-slate-800 bg-[#131B2E] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-50">
                Datos rápidos de contacto y temporada
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Modifica aquí los datos globales del club o restablece el contenido por defecto.
              </p>
            </div>

            <button
              type="button"
              disabled={resetting}
              onClick={handleResetDefaults}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-[#0B0F19] px-4 py-2 text-xs font-semibold text-slate-300 hover:border-rose-500/50 hover:text-rose-300 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {resetting ? "Restableciendo..." : "Restablecer valores originales"}
            </button>
          </div>

          <form onSubmit={handleSaveClubInfo} className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">Temporada</label>
              <input
                type="text"
                value={cmsData.clubInfo.season}
                onChange={(e) =>
                  setCmsData((prev) => ({
                    ...prev,
                    clubInfo: { ...prev.clubInfo, season: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Email oficial
              </label>
              <input
                type="email"
                value={cmsData.clubInfo.email}
                onChange={(e) =>
                  setCmsData((prev) => ({
                    ...prev,
                    clubInfo: { ...prev.clubInfo, email: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Teléfono visible
              </label>
              <input
                type="text"
                value={cmsData.clubInfo.phoneDisplay}
                onChange={(e) =>
                  setCmsData((prev) => ({
                    ...prev,
                    clubInfo: { ...prev.clubInfo, phoneDisplay: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Número WhatsApp (formato internacional sin +)
              </label>
              <input
                type="text"
                value={cmsData.clubInfo.whatsappNumber}
                onChange={(e) =>
                  setCmsData((prev) => ({
                    ...prev,
                    clubInfo: { ...prev.clubInfo, whatsappNumber: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                Usuario Instagram
              </label>
              <input
                type="text"
                value={cmsData.clubInfo.instagramHandle}
                onChange={(e) =>
                  setCmsData((prev) => ({
                    ...prev,
                    clubInfo: { ...prev.clubInfo, instagramHandle: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                URL Instagram
              </label>
              <input
                type="url"
                value={cmsData.clubInfo.instagramUrl}
                onChange={(e) =>
                  setCmsData((prev) => ({
                    ...prev,
                    clubInfo: { ...prev.clubInfo, instagramUrl: e.target.value },
                  }))
                }
                className="w-full rounded-xl border border-slate-800 bg-[#0B0F19] px-3.5 py-2.5 text-sm text-slate-100 outline-none focus:border-emerald-400"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 sm:col-span-2">
              {statusMessage ? (
                <p
                  className={`text-xs font-semibold ${
                    statusMessage.type === "success" ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {statusMessage.text}
                </p>
              ) : (
                <span />
              )}

              <button
                type="submit"
                disabled={saving}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-50"
              >
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {saving ? "Guardando..." : "Guardar cambios"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
