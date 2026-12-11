"use client";

import React, { useEffect, useState } from "react";
import {
  Check,
  ClipboardCopy,
  Crosshair,
  ExternalLink,
  ListPlus,
  Loader2,
  Send,
  Trash2,
  X,
} from "lucide-react";
import type { DevRequestItem } from "@/types/cms";
import { useCms } from "./CmsContext";

interface HoveredTarget {
  rect: { top: number; left: number; width: number; height: number };
  selector: string;
  component: string;
  tag: string;
}

interface SelectedTarget {
  selector: string;
  component: string;
  elementTag: string;
  elementText: string;
  coordinates: { x: number; y: number };
  popoverPos: { top: number; left: number };
  viewport: {
    width: number;
    height: number;
    device: "mobile" | "tablet" | "desktop";
  };
}

interface SyncResponse {
  ok?: boolean;
  error?: string;
  promptText?: string;
  mode?: "local-git" | "github-api";
  commitUrl?: string;
  issueUrl?: string;
  committed?: boolean;
  pushed?: boolean;
  gitWarning?: string;
}

function buildCssSelector(el: HTMLElement): string {
  if (el.id) {
    return `#${el.id}`;
  }

  const parts: string[] = [];
  let current: HTMLElement | null = el;
  let depth = 0;

  while (current && current.tagName.toLowerCase() !== "html" && depth < 5) {
    const tag = current.tagName.toLowerCase();
    if (current.id) {
      parts.unshift(`#${current.id}`);
      break;
    }

    const parent: HTMLElement | null = current.parentElement;
    if (parent) {
      const sameTagSiblings = Array.from(parent.children).filter(
        (child) => child.tagName === current?.tagName
      );
      if (sameTagSiblings.length > 1) {
        const index = sameTagSiblings.indexOf(current) + 1;
        parts.unshift(`${tag}:nth-of-type(${index})`);
      } else {
        parts.unshift(tag);
      }
    } else {
      parts.unshift(tag);
    }

    current = parent;
    depth += 1;
  }

  return parts.join(" > ");
}

function getClosestComponentName(el: HTMLElement): string {
  const compEl = el.closest("[data-component]");
  if (compEl) {
    return compEl.getAttribute("data-component") || "PageRoot";
  }
  const sectionEl = el.closest("section, header, footer, main");
  if (sectionEl?.id) {
    return `Section#${sectionEl.id}`;
  }
  return "ClubLanding";
}

function getViewportInfo() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const device: "mobile" | "tablet" | "desktop" =
    width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop";
  return { width, height, device };
}

export function VisualInspector() {
  const { inspectorMode, setInspectorMode, showToast } = useCms();
  const [hovered, setHovered] = useState<HoveredTarget | null>(null);
  const [selected, setSelected] = useState<SelectedTarget | null>(null);
  const [instruction, setInstruction] = useState("");
  const [queue, setQueue] = useState<DevRequestItem[]>([]);
  const [sending, setSending] = useState(false);
  const [lastResult, setLastResult] = useState<SyncResponse | null>(null);

  useEffect(() => {
    if (!inspectorMode) {
      setHovered(null);
      setSelected(null);
      setInstruction("");
      return;
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (selected) return;
      const target = event.target as HTMLElement | null;
      if (!target || target.closest('[data-cms-ui="true"]')) {
        setHovered(null);
        return;
      }

      const rect = target.getBoundingClientRect();
      setHovered({
        rect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        selector: buildCssSelector(target),
        component: getClosestComponentName(target),
        tag: target.tagName.toLowerCase(),
      });
    };

    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target || target.closest('[data-cms-ui="true"]')) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const viewport = getViewportInfo();
      const popoverW = 360;
      const popoverH = 290;
      const left = Math.max(
        16,
        Math.min(event.clientX + 14, viewport.width - popoverW - 16)
      );
      const top = Math.max(
        16,
        Math.min(event.clientY + 14, viewport.height - popoverH - 80)
      );

      setSelected({
        selector: buildCssSelector(target),
        component: getClosestComponentName(target),
        elementTag: target.tagName.toLowerCase(),
        elementText: (target.innerText || target.getAttribute("aria-label") || "")
          .trim()
          .slice(0, 180),
        coordinates: {
          x: Math.round(event.clientX + window.scrollX),
          y: Math.round(event.clientY + window.scrollY),
        },
        popoverPos: { top, left },
        viewport,
      });
      setInstruction("");
      setLastResult(null);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (selected) {
          setSelected(null);
        } else {
          setInspectorMode(false);
        }
      }
    };

    document.addEventListener("mousemove", handleMouseMove, true);
    document.addEventListener("click", handleClick, true);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove, true);
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [inspectorMode, selected, setInspectorMode]);

  const buildCurrentItem = (): DevRequestItem | null => {
    if (!selected || !instruction.trim()) return null;
    return {
      id: `req-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      instruction: instruction.trim(),
      selector: selected.selector,
      elementTag: selected.elementTag,
      elementText: selected.elementText,
      component: selected.component,
      coordinates: selected.coordinates,
      viewport: selected.viewport,
      pagePath: window.location.pathname,
      createdAt: new Date().toISOString(),
    };
  };

  const handleAddToQueue = () => {
    const item = buildCurrentItem();
    if (!item) return;
    setQueue((prev) => [...prev, item]);
    setSelected(null);
    setInstruction("");
    showToast({
      type: "info",
      text: "Anotación añadida a la cola. Puedes seguir apuntando más elementos.",
    });
  };

  const sendItems = async (itemsToSend: DevRequestItem[]) => {
    if (itemsToSend.length === 0) return;
    setSending(true);
    setLastResult(null);

    try {
      const res = await fetch("/api/dev-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: itemsToSend }),
      });

      const json = (await res.json()) as SyncResponse;
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Error al sincronizar la petición.");
      }

      if (json.promptText && navigator.clipboard?.writeText) {
        try {
          await navigator.clipboard.writeText(json.promptText);
        } catch {
          // Clipboard permission optional
        }
      }

      setLastResult(json);
      setQueue([]);
      setSelected(null);
      setInstruction("");

      showToast({
        type: "success",
        text:
          json.mode === "github-api"
            ? "Petición sincronizada en GitHub (commit + issue) y copiada al portapapeles."
            : json.pushed
              ? "Guardado en .antigravity/pending-tasks.md, commit+push a GitHub y copiado al portapapeles."
              : "Guardado en .antigravity/pending-tasks.md y copiado al portapapeles.",
      });
    } catch (error) {
      showToast({
        type: "error",
        text: error instanceof Error ? error.message : "Error al enviar la petición.",
      });
    } finally {
      setSending(false);
    }
  };

  const handleSendSingleNow = () => {
    const item = buildCurrentItem();
    if (!item) return;
    void sendItems([...queue, item]);
  };

  if (!inspectorMode) return null;

  return (
    <>
      <div
        data-cms-ui="true"
        className="fixed top-20 left-1/2 z-[65] flex -translate-x-1/2 items-center gap-3 rounded-full border border-sky-400/50 bg-[#0B0F19]/95 px-4 py-2 text-xs font-semibold text-sky-200 shadow-2xl shadow-black/60 backdrop-blur-xl"
      >
        <Crosshair className="h-4 w-4 animate-pulse text-sky-400" />
        <span>Modo Inspector activo: haz clic en cualquier elemento para pedir un cambio</span>
        <button
          type="button"
          onClick={() => setInspectorMode(false)}
          className="cursor-pointer rounded-full bg-slate-800 px-2.5 py-1 text-[11px] text-slate-200 hover:bg-slate-700"
        >
          Salir (Esc)
        </button>
      </div>

      {hovered && !selected && (
        <div
          data-cms-ui="true"
          className="pointer-events-none fixed z-[60] rounded-md border-2 border-sky-400 bg-sky-400/10 transition-all duration-75"
          style={{
            top: hovered.rect.top,
            left: hovered.rect.left,
            width: hovered.rect.width,
            height: hovered.rect.height,
          }}
        >
          <div className="absolute -top-7 left-0 flex max-w-xs items-center gap-1.5 truncate rounded-md bg-sky-400 px-2 py-0.5 text-[11px] font-bold text-slate-950 shadow-lg">
            <span>{hovered.component}</span>
            <span className="opacity-70">·</span>
            <span className="font-mono text-[10px]">&lt;{hovered.tag}&gt;</span>
          </div>
        </div>
      )}

      {selected && (
        <div
          data-cms-ui="true"
          style={{
            top: selected.popoverPos.top,
            left: selected.popoverPos.left,
          }}
          className="fixed z-[75] w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl border border-sky-400/50 bg-[#131B2E]/98 p-4 shadow-2xl shadow-black/70 backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-400/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
                <Crosshair className="h-3 w-3" />
                {selected.component} · &lt;{selected.elementTag}&gt;
              </span>
              <p className="mt-1.5 truncate font-mono text-[11px] text-slate-400">
                {selected.selector}
              </p>
              <p className="text-[10px] text-slate-500">
                ({selected.coordinates.x}, {selected.coordinates.y}) · {selected.viewport.device}{" "}
                {selected.viewport.width}x{selected.viewport.height}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#0B0F19] text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <textarea
            rows={3}
            autoFocus
            value={instruction}
            onChange={(e) => setInstruction(e.target.value)}
            placeholder="Describe el cambio técnico o de diseño (ej. Aquí quiero un botón que descargue el calendario en PDF)..."
            className="mt-3 w-full resize-none rounded-xl border border-slate-700 bg-[#0B0F19] p-3 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
          />

          <div className="mt-3 flex items-center justify-between gap-2">
            <button
              type="button"
              disabled={!instruction.trim() || sending}
              onClick={handleAddToQueue}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0B0F19] px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300 disabled:opacity-40"
            >
              <ListPlus className="h-3.5 w-3.5" />
              Encolar
            </button>

            <button
              type="button"
              disabled={!instruction.trim() || sending}
              onClick={handleSendSingleNow}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-40"
            >
              {sending ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  Enviar a Antigravity / GitHub
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {queue.length > 0 && (
        <div
          data-cms-ui="true"
          className="fixed right-4 bottom-24 z-[70] w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-sky-400/40 bg-[#131B2E]/95 p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold tracking-wider text-sky-300 uppercase">
              Cola de cambios ({queue.length})
            </p>
            <button
              type="button"
              onClick={() => setQueue([])}
              className="cursor-pointer text-[11px] text-slate-400 hover:text-rose-400"
            >
              Vaciar
            </button>
          </div>

          <ul className="mt-2.5 max-h-44 space-y-2 overflow-y-auto">
            {queue.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-2 rounded-xl border border-slate-800 bg-[#0B0F19] p-2.5 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-emerald-400">{item.component}</p>
                  <p className="mt-0.5 line-clamp-2 text-slate-300">{item.instruction}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setQueue((prev) => prev.filter((entry) => entry.id !== item.id))
                  }
                  className="shrink-0 cursor-pointer text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>

          <button
            type="button"
            disabled={sending}
            onClick={() => void sendItems(queue)}
            className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-50"
          >
            {sending ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Sincronizando cola...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                Enviar {queue.length} cambios a Antigravity / GitHub
              </>
            )}
          </button>
        </div>
      )}

      {lastResult && (
        <div
          data-cms-ui="true"
          className="fixed bottom-24 left-4 z-[70] w-96 max-w-[calc(100vw-2rem)] rounded-2xl border border-emerald-500/45 bg-[#131B2E]/98 p-4 shadow-2xl backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400">
              <Check className="h-4 w-4" />
              <span>Petición sincronizada</span>
            </div>
            <button
              type="button"
              onClick={() => setLastResult(null)}
              className="cursor-pointer text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-2 text-xs text-slate-300">
            {lastResult.mode === "github-api"
              ? "Commit añadido a .antigravity/pending-tasks.md y GitHub Issue creado con etiqueta antigravity-task."
              : "Guardado en .antigravity/pending-tasks.md y prompt copiado al portapapeles."}
          </p>

          {lastResult.gitWarning && (
            <p className="mt-1.5 text-[11px] text-amber-300">{lastResult.gitWarning}</p>
          )}

          <div className="mt-3 flex flex-wrap gap-2">
            {lastResult.promptText && (
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(lastResult.promptText || "");
                  showToast({ type: "info", text: "Prompt copiado al portapapeles." });
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F19] px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:border-emerald-400"
              >
                <ClipboardCopy className="h-3.5 w-3.5 text-emerald-400" />
                Copiar prompt
              </button>
            )}
            {lastResult.issueUrl && (
              <a
                href={lastResult.issueUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-sky-400/15 px-3 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-400/25"
              >
                Ver Issue
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {lastResult.commitUrl && (
              <a
                href={lastResult.commitUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/25"
              >
                Ver Commit
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
