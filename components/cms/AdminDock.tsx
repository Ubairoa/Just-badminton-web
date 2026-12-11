"use client";

import React from "react";
import Link from "next/link";
import {
  Crosshair,
  Loader2,
  LogOut,
  Pencil,
  Redo2,
  RotateCcw,
  Save,
  Settings,
  Undo2,
  X,
} from "lucide-react";
import { useCms } from "./CmsContext";

export function AdminDock() {
  const {
    isAdmin,
    adminUsername,
    editMode,
    inspectorMode,
    isDirty,
    isSaving,
    canUndo,
    canRedo,
    toast,
    setEditMode,
    setInspectorMode,
    undo,
    redo,
    discardChanges,
    saveChanges,
    logout,
    clearToast,
  } = useCms();

  return (
    <>
      {toast && (
        <div
          data-cms-ui="true"
          className={`fixed top-20 right-4 z-[80] flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-xs font-semibold shadow-2xl backdrop-blur-xl ${
            toast.type === "success"
              ? "border-emerald-500/50 bg-[#0E1E1A]/95 text-emerald-200"
              : toast.type === "error"
                ? "border-rose-500/50 bg-[#261118]/95 text-rose-200"
                : "border-sky-400/50 bg-[#0F1B2E]/95 text-sky-200"
          }`}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={clearToast}
            className="cursor-pointer opacity-70 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {isAdmin && (
        <div
          data-cms-ui="true"
          className="fixed bottom-4 left-1/2 z-[65] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 flex-wrap items-center justify-center gap-2 rounded-2xl border border-slate-700/90 bg-[#0B0F19]/92 px-3 py-2 shadow-2xl shadow-black/70 backdrop-blur-xl sm:rounded-full sm:px-4"
        >
          <div className="flex items-center gap-2 pr-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="hidden text-xs font-bold text-slate-200 md:inline">
              {adminUsername || "Admin"}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setEditMode(!editMode)}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              editMode
                ? "bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/25"
                : "border border-slate-700 bg-[#131B2E] text-slate-200 hover:border-emerald-500/50"
            }`}
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Modo Edición</span>
            <span
              className={`inline-flex h-4 w-7 items-center rounded-full p-0.5 transition-colors ${
                editMode ? "bg-slate-950/30" : "bg-slate-700"
              }`}
            >
              <span
                className={`h-3 w-3 rounded-full bg-white transition-transform ${
                  editMode ? "translate-x-3" : "translate-x-0"
                }`}
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setInspectorMode(!inspectorMode)}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
              inspectorMode
                ? "bg-sky-400 text-slate-950 shadow-md shadow-sky-400/25"
                : "border border-slate-700 bg-[#131B2E] text-sky-300 hover:border-sky-400/60"
            }`}
          >
            <Crosshair className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">🎯 Apuntar y Pedir Cambio (Dev Prompt)</span>
            <span className="sm:hidden">🎯 Dev Prompt</span>
          </button>

          {(editMode || isDirty) && (
            <>
              <span className="hidden h-4 w-px bg-slate-700 sm:inline-block" />

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  title="Deshacer"
                  disabled={!canUndo}
                  onClick={undo}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-[#131B2E] text-slate-200 hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Undo2 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  title="Rehacer"
                  disabled={!canRedo}
                  onClick={redo}
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-[#131B2E] text-slate-200 hover:border-slate-500 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <Redo2 className="h-3.5 w-3.5" />
                </button>
                {isDirty && (
                  <button
                    type="button"
                    title="Descartar cambios sin guardar"
                    onClick={discardChanges}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-[#131B2E] text-slate-300 hover:border-rose-500/60 hover:text-rose-400"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                disabled={!isDirty || isSaving}
                onClick={() => void saveChanges()}
                className="relative inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-lime-400 px-3.5 py-1.5 text-xs font-extrabold text-slate-950 transition-all hover:bg-lime-300 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {isSaving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Save className="h-3.5 w-3.5" />
                )}
                <span>{isSaving ? "Guardando..." : "Guardar Cambios"}</span>
                {isDirty && !isSaving && (
                  <span className="h-2 w-2 rounded-full bg-slate-950" />
                )}
              </button>
            </>
          )}

          <span className="hidden h-4 w-px bg-slate-700 sm:inline-block" />

          <Link
            href="/admin"
            title="Panel /admin"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-700 bg-[#131B2E] text-slate-300 transition-colors hover:border-emerald-400 hover:text-emerald-400"
          >
            <Settings className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => void logout()}
            title="Cerrar sesión de administrador"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-semibold text-rose-300 transition-colors hover:bg-rose-500 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">Cerrar sesión</span>
          </button>
        </div>
      )}
    </>
  );
}
