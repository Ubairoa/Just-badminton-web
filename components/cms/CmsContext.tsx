"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CmsData } from "@/types/cms";

interface ToastMessage {
  type: "success" | "error" | "info";
  text: string;
}

interface CmsContextValue {
  data: CmsData;
  isAdmin: boolean;
  adminUsername?: string;
  editMode: boolean;
  inspectorMode: boolean;
  isDirty: boolean;
  isSaving: boolean;
  canUndo: boolean;
  canRedo: boolean;
  toast: ToastMessage | null;
  setEditMode: (next: boolean) => void;
  setInspectorMode: (next: boolean) => void;
  updateData: (updater: (prev: CmsData) => CmsData) => void;
  undo: () => void;
  redo: () => void;
  discardChanges: () => void;
  saveChanges: () => Promise<void>;
  logout: () => Promise<void>;
  showToast: (toast: ToastMessage) => void;
  clearToast: () => void;
}

const CmsContext = createContext<CmsContextValue | null>(null);

interface CmsProviderProps {
  initialData: CmsData;
  initialIsAdmin: boolean;
  initialUsername?: string;
  children: React.ReactNode;
}

export function CmsProvider({
  initialData,
  initialIsAdmin,
  initialUsername,
  children,
}: CmsProviderProps) {
  const [savedSnapshot, setSavedSnapshot] = useState<CmsData>(initialData);
  const [data, setData] = useState<CmsData>(initialData);
  const [past, setPast] = useState<CmsData[]>([]);
  const [future, setFuture] = useState<CmsData[]>([]);

  const [isAdmin, setIsAdmin] = useState<boolean>(initialIsAdmin);
  const [adminUsername, setAdminUsername] = useState<string | undefined>(initialUsername);
  const [editMode, setEditModeState] = useState<boolean>(false);
  const [inspectorMode, setInspectorModeState] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const isDirty = JSON.stringify(data) !== JSON.stringify(savedSnapshot);

  useEffect(() => {
    if (!initialIsAdmin) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get("edit") === "1") {
      setEditModeState(true);
      setInspectorModeState(false);
    } else if (params.get("inspect") === "1") {
      setInspectorModeState(true);
      setEditModeState(false);
    }
  }, [initialIsAdmin]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((nextToast: ToastMessage) => {
    setToast(nextToast);
  }, []);

  const clearToast = useCallback(() => {
    setToast(null);
  }, []);

  const setEditMode = useCallback(
    (next: boolean) => {
      if (!isAdmin) return;
      setEditModeState(next);
      if (next) setInspectorModeState(false);
    },
    [isAdmin]
  );

  const setInspectorMode = useCallback(
    (next: boolean) => {
      if (!isAdmin) return;
      setInspectorModeState(next);
      if (next) setEditModeState(false);
    },
    [isAdmin]
  );

  const updateData = useCallback((updater: (prev: CmsData) => CmsData) => {
    setData((prev) => {
      const next = updater(prev);
      if (JSON.stringify(next) === JSON.stringify(prev)) {
        return prev;
      }
      setPast((history) => [...history.slice(-29), prev]);
      setFuture([]);
      return next;
    });
  }, []);

  const undo = useCallback(() => {
    setPast((history) => {
      if (history.length === 0) return history;
      const previous = history[history.length - 1];
      setFuture((f) => [data, ...f]);
      setData(previous);
      return history.slice(0, -1);
    });
  }, [data]);

  const redo = useCallback(() => {
    setFuture((f) => {
      if (f.length === 0) return f;
      const [next, ...rest] = f;
      setPast((history) => [...history, data]);
      setData(next);
      return rest;
    });
  }, [data]);

  const discardChanges = useCallback(() => {
    setData(savedSnapshot);
    setPast([]);
    setFuture([]);
    showToast({ type: "info", text: "Cambios sin guardar descartados." });
  }, [savedSnapshot, showToast]);

  const saveChanges = useCallback(async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/cms/data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data }),
      });

      const json = (await res.json()) as {
        ok?: boolean;
        data?: CmsData;
        backend?: string;
        error?: string;
      };

      if (!res.ok || !json.ok || !json.data) {
        throw new Error(json.error || "No se pudieron guardar los cambios.");
      }

      setSavedSnapshot(json.data);
      setData(json.data);
      setPast([]);
      setFuture([]);
      showToast({
        type: "success",
        text: `Cambios publicados en vivo (${json.backend}).`,
      });
    } catch (error) {
      showToast({
        type: "error",
        text: error instanceof Error ? error.message : "Error al guardar.",
      });
    } finally {
      setIsSaving(false);
    }
  }, [data, showToast]);

  const logout = useCallback(async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setIsAdmin(false);
      setAdminUsername(undefined);
      setEditModeState(false);
      setInspectorModeState(false);
      if (window.location.search.includes("edit=") || window.location.search.includes("inspect=")) {
        window.history.replaceState({}, "", window.location.pathname);
      }
      showToast({
        type: "info",
        text: "Sesión de administrador cerrada. Estás viendo la web como visitante.",
      });
    }
  }, [showToast]);

  return (
    <CmsContext.Provider
      value={{
        data,
        isAdmin,
        adminUsername,
        editMode,
        inspectorMode,
        isDirty,
        isSaving,
        canUndo: past.length > 0,
        canRedo: future.length > 0,
        toast,
        setEditMode,
        setInspectorMode,
        updateData,
        undo,
        redo,
        discardChanges,
        saveChanges,
        logout,
        showToast,
        clearToast,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
}

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error("useCms debe utilizarse dentro de CmsProvider.");
  }
  return ctx;
}
