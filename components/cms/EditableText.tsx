"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  Italic,
  Link2,
  List,
  ListOrdered,
  Redo2,
  Underline,
  Undo2,
  X,
} from "lucide-react";
import { sanitizeRichHtml } from "@/lib/sanitizeHtml";
import { useCms } from "./CmsContext";

type TextTag = "span" | "p" | "h1" | "h2" | "h3" | "div";

interface EditableTextProps {
  value: string;
  onChange: (nextHtml: string) => void;
  as?: TextTag;
  className?: string;
  multiline?: boolean;
  placeholder?: string;
}

const ACCENT_COLORS = [
  { label: "Verde pista", hex: "#10B981" },
  { label: "Azul cielo", hex: "#38BDF8" },
  { label: "Blanco", hex: "#F8FAFC" },
  { label: "Gris suave", hex: "#94A3B8" },
];

export function EditableText({
  value,
  onChange,
  as = "span",
  className = "",
  multiline = true,
  placeholder = "Escribe aquí...",
}: EditableTextProps) {
  const { editMode } = useCms();
  const [focused, setFocused] = useState(false);
  const [linkMode, setLinkMode] = useState(false);
  const [linkUrl, setLinkUrl] = useState("https://");
  const editorRef = useRef<HTMLElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const savedRangeRef = useRef<Range | null>(null);

  const sanitized = sanitizeRichHtml(value);

  useEffect(() => {
    if (!editMode) {
      setFocused(false);
      setLinkMode(false);
    }
  }, [editMode]);

  useEffect(() => {
    const el = editorRef.current;
    if (!el || focused) return;
    if (el.innerHTML !== sanitized) {
      el.innerHTML = sanitized;
    }
  }, [sanitized, focused, editMode]);

  useEffect(() => {
    if (!focused) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        commitCurrentHtml();
        setFocused(false);
        setLinkMode(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  });

  const commitCurrentHtml = () => {
    const el = editorRef.current;
    if (!el) return;
    const cleaned = sanitizeRichHtml(el.innerHTML);
    if (cleaned !== sanitized) {
      onChange(cleaned);
    }
  };

  const saveSelection = () => {
    const selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
      savedRangeRef.current = selection.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    const selection = window.getSelection();
    if (selection && savedRangeRef.current) {
      selection.removeAllRanges();
      selection.addRange(savedRangeRef.current);
    }
  };

  const runCommand = (command: string, arg?: string) => {
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(command, false, arg);
    saveSelection();
    commitCurrentHtml();
  };

  const openLinkInput = () => {
    saveSelection();
    const selection = window.getSelection();
    const anchorNode = selection?.anchorNode?.parentElement?.closest("a");
    setLinkUrl(anchorNode?.getAttribute("href") || "https://");
    setLinkMode(true);
  };

  const applyLink = () => {
    const trimmed = linkUrl.trim();
    if (trimmed) {
      runCommand("createLink", trimmed);
    }
    setLinkMode(false);
  };

  if (!editMode) {
    const Tag = as;
    return (
      <Tag
        className={className}
        dangerouslySetInnerHTML={{ __html: sanitized }}
      />
    );
  }

  const Tag = as;
  const isInlineTag = as === "span";

  return (
    <div
      ref={wrapperRef}
      data-cms-ui="true"
      className={`${isInlineTag ? "relative inline-block max-w-full" : "relative block"}`}
      onClick={(e) => {
        e.stopPropagation();
      }}
    >
      {focused && (
        <div
          data-cms-ui="true"
          onMouseDown={(e) => {
            if ((e.target as HTMLElement).tagName !== "INPUT") {
              e.preventDefault();
            }
          }}
          className="absolute -top-13 left-0 z-50 flex flex-wrap items-center gap-1 rounded-xl border border-emerald-500/45 bg-[#0B0F19]/95 p-1.5 text-slate-200 shadow-2xl shadow-black/60 backdrop-blur-xl"
        >
          {!linkMode ? (
            <>
              <button
                type="button"
                title="Negrita"
                onClick={() => runCommand("bold")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-emerald-400"
              >
                <Bold className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Cursiva"
                onClick={() => runCommand("italic")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-emerald-400"
              >
                <Italic className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Subrayado"
                onClick={() => runCommand("underline")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-emerald-400"
              >
                <Underline className="h-3.5 w-3.5" />
              </button>

              <span className="mx-0.5 h-4 w-px bg-slate-700" />

              {ACCENT_COLORS.map((color) => (
                <button
                  key={color.hex}
                  type="button"
                  title={`Color: ${color.label}`}
                  onClick={() => runCommand("foreColor", color.hex)}
                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md hover:bg-slate-800"
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-slate-600"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              ))}

              <span className="mx-0.5 h-4 w-px bg-slate-700" />

              <button
                type="button"
                title="Alinear a la izquierda"
                onClick={() => runCommand("justifyLeft")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-sky-400"
              >
                <AlignLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Centrar"
                onClick={() => runCommand("justifyCenter")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-sky-400"
              >
                <AlignCenter className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Alinear a la derecha"
                onClick={() => runCommand("justifyRight")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-sky-400"
              >
                <AlignRight className="h-3.5 w-3.5" />
              </button>

              {multiline && (
                <>
                  <span className="mx-0.5 h-4 w-px bg-slate-700" />
                  <button
                    type="button"
                    title="Lista con viñetas"
                    onClick={() => runCommand("insertUnorderedList")}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-emerald-400"
                  >
                    <List className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="Lista numerada"
                    onClick={() => runCommand("insertOrderedList")}
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-emerald-400"
                  >
                    <ListOrdered className="h-3.5 w-3.5" />
                  </button>
                </>
              )}

              <span className="mx-0.5 h-4 w-px bg-slate-700" />

              <button
                type="button"
                title="Insertar o editar enlace"
                onClick={openLinkInput}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800 hover:text-sky-400"
              >
                <Link2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Deshacer"
                onClick={() => runCommand("undo")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Rehacer"
                onClick={() => runCommand("redo")}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg hover:bg-slate-800"
              >
                <Redo2 className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-1.5 px-1">
              <input
                type="url"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyLink();
                  } else if (e.key === "Escape") {
                    setLinkMode(false);
                  }
                }}
                placeholder="https://..."
                className="w-44 rounded-lg border border-slate-700 bg-[#131B2E] px-2.5 py-1 text-xs text-slate-100 outline-none focus:border-emerald-400"
                autoFocus
              />
              <button
                type="button"
                onClick={applyLink}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setLinkMode(false)}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      <Tag
        ref={(node: HTMLElement | null) => {
          editorRef.current = node;
        }}
        contentEditable
        suppressContentEditableWarning
        data-placeholder={placeholder}
        onFocus={() => {
          setFocused(true);
          saveSelection();
        }}
        onKeyUp={saveSelection}
        onMouseUp={saveSelection}
        onInput={() => {
          commitCurrentHtml();
        }}
        onKeyDown={(e: React.KeyboardEvent) => {
          if (!multiline && e.key === "Enter") {
            e.preventDefault();
            editorRef.current?.blur();
            commitCurrentHtml();
            setFocused(false);
          }
        }}
        className={`${className} cursor-text rounded-md outline-none transition-all ${
          focused
            ? "bg-emerald-500/10 ring-2 ring-emerald-400 ring-offset-2 ring-offset-[#0B0F19]"
            : "ring-1 ring-dashed ring-emerald-400/50 hover:bg-emerald-500/5 hover:ring-emerald-400"
        }`}
        dangerouslySetInnerHTML={{ __html: sanitized }}
      />
    </div>
  );
}
