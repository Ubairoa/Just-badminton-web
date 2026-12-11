"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Crop, ImagePlus, Loader2, Move, Upload, X, ZoomIn } from "lucide-react";

export type AspectPreset = "free" | "16:9" | "4:3" | "3:2" | "1:1";

interface ImageCropModalProps {
  open: boolean;
  initialFile?: File | null;
  currentUrl?: string;
  defaultAspect?: AspectPreset;
  onClose: () => void;
  onUploaded: (url: string) => void;
}

const ASPECT_OPTIONS: { id: AspectPreset; label: string; ratio: number | null }[] = [
  { id: "16:9", label: "16:9", ratio: 16 / 9 },
  { id: "4:3", label: "4:3", ratio: 4 / 3 },
  { id: "3:2", label: "3:2", ratio: 3 / 2 },
  { id: "1:1", label: "1:1", ratio: 1 },
  { id: "free", label: "Original", ratio: null },
];

export function ImageCropModal({
  open,
  initialFile,
  currentUrl,
  defaultAspect = "16:9",
  onClose,
  onUploaded,
}: ImageCropModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string>("");
  const [imageEl, setImageEl] = useState<HTMLImageElement | null>(null);
  const [aspect, setAspect] = useState<AspectPreset>(defaultAspect);
  const [zoom, setZoom] = useState<number>(1);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string>("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setAspect(defaultAspect);
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setError("");
    if (initialFile) {
      handleFileSelect(initialFile);
    } else {
      setSelectedFile(null);
      setPreviewSrc("");
      setImageEl(null);
    }
  }, [open, initialFile, defaultAspect]);

  useEffect(() => {
    if (!previewSrc) return;
    const img = new window.Image();
    img.onload = () => {
      setImageEl(img);
      setZoom(1);
      setOffset({ x: 0, y: 0 });
    };
    img.src = previewSrc;
  }, [previewSrc]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageEl) return;

    const chosen = ASPECT_OPTIONS.find((item) => item.id === aspect);
    const targetRatio = chosen?.ratio ?? imageEl.naturalWidth / imageEl.naturalHeight;

    const previewWidth = 640;
    const previewHeight = Math.max(240, Math.round(previewWidth / targetRatio));
    canvas.width = previewWidth;
    canvas.height = previewHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#0B0F19";
    ctx.fillRect(0, 0, previewWidth, previewHeight);

    const baseScale = Math.max(
      previewWidth / imageEl.naturalWidth,
      previewHeight / imageEl.naturalHeight
    );
    const finalScale = baseScale * zoom;
    const drawW = imageEl.naturalWidth * finalScale;
    const drawH = imageEl.naturalHeight * finalScale;

    const maxPanX = Math.max(0, (drawW - previewWidth) / 2);
    const maxPanY = Math.max(0, (drawH - previewHeight) / 2);
    const clampedX = Math.max(-maxPanX, Math.min(maxPanX, offset.x));
    const clampedY = Math.max(-maxPanY, Math.min(maxPanY, offset.y));

    const drawX = (previewWidth - drawW) / 2 + clampedX;
    const drawY = (previewHeight - drawH) / 2 + clampedY;

    ctx.drawImage(imageEl, drawX, drawY, drawW, drawH);
  }, [imageEl, aspect, zoom, offset]);

  const handleFileSelect = (file: File) => {
    if (!file.type.startsWith("image/")) {
      setError("Selecciona un archivo de imagen válido (JPG, PNG, WebP o SVG).");
      return;
    }
    setError("");
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;
    setUploading(true);
    setError("");

    try {
      let uploadBlob: Blob = selectedFile;
      let uploadName = selectedFile.name;

      if (selectedFile.type !== "image/svg+xml" && imageEl) {
        const chosen = ASPECT_OPTIONS.find((item) => item.id === aspect);
        const targetRatio = chosen?.ratio ?? imageEl.naturalWidth / imageEl.naturalHeight;
        const maxWidth = Math.min(1600, Math.max(800, imageEl.naturalWidth));
        const outW = maxWidth;
        const outH = Math.round(outW / targetRatio);

        const offscreen = document.createElement("canvas");
        offscreen.width = outW;
        offscreen.height = outH;
        const ctx = offscreen.getContext("2d");

        if (ctx) {
          const baseScale = Math.max(
            outW / imageEl.naturalWidth,
            outH / imageEl.naturalHeight
          );
          const finalScale = baseScale * zoom;
          const drawW = imageEl.naturalWidth * finalScale;
          const drawH = imageEl.naturalHeight * finalScale;
          const previewWidth = 640;
          const ratioScale = outW / previewWidth;
          const drawX = (outW - drawW) / 2 + offset.x * ratioScale;
          const drawY = (outH - drawH) / 2 + offset.y * ratioScale;

          ctx.drawImage(imageEl, drawX, drawY, drawW, drawH);

          const compressed = await new Promise<Blob | null>((resolve) =>
            offscreen.toBlob((blob) => resolve(blob), "image/webp", 0.85)
          );

          if (compressed) {
            uploadBlob = compressed;
            uploadName = `${selectedFile.name.replace(/\.[^/.]+$/, "")}.webp`;
          }
        }
      }

      const formData = new FormData();
      formData.append("file", uploadBlob, uploadName);

      const res = await fetch("/api/cms/upload", {
        method: "POST",
        body: formData,
      });

      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || "Error al subir la imagen.");
      }

      onUploaded(json.url);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo subir la imagen.");
    } finally {
      setUploading(false);
    }
  };

  if (!open) return null;

  return (
    <div
      data-cms-ui="true"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <Crop className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-display text-base font-bold text-slate-50">
                Gestor y recorte de imagen
              </h3>
              <p className="text-xs text-slate-400">
                Arrastra una imagen, ajusta el encuadre y se optimizará a WebP automáticamente.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar gestor de imagen"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-[#0B0F19] text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {!imageEl ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragOver(false);
                const dropped = e.dataTransfer.files?.[0];
                if (dropped) handleFileSelect(dropped);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
                isDragOver
                  ? "border-emerald-400 bg-emerald-500/10"
                  : "border-slate-700 bg-[#0B0F19]/80 hover:border-emerald-500/60"
              }`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <ImagePlus className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-100">
                Arrastra y suelta una imagen aquí, o haz clic para seleccionarla
              </p>
              <p className="mt-1 text-xs text-slate-400">JPG, PNG, WebP, AVIF o SVG (máx. 5 MB)</p>
              {currentUrl && (
                <p className="mt-4 max-w-md truncate rounded-full border border-slate-800 bg-[#131B2E] px-3 py-1 text-[11px] text-slate-400">
                  Actual: {currentUrl}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0B0F19]">
                <canvas
                  ref={canvasRef}
                  onMouseDown={(e) => {
                    setDragging(true);
                    setDragStart({ x: e.clientX - offset.x, y: e.clientY - offset.y });
                  }}
                  onMouseMove={(e) => {
                    if (!dragging) return;
                    setOffset({ x: e.clientX - dragStart.x, y: e.clientY - dragStart.y });
                  }}
                  onMouseUp={() => setDragging(false)}
                  onMouseLeave={() => setDragging(false)}
                  className="max-h-72 w-full cursor-grab object-contain active:cursor-grabbing"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#0B0F19]/85 px-2.5 py-1 text-[11px] font-medium text-slate-300">
                  <Move className="h-3 w-3 text-emerald-400" />
                  Arrastra para encuadrar
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  {ASPECT_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setAspect(option.id);
                        setOffset({ x: 0, y: 0 });
                      }}
                      className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                        aspect === option.id
                          ? "bg-emerald-500 text-slate-950"
                          : "bg-[#0B0F19] text-slate-400 hover:text-slate-100"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>

                <label className="flex items-center gap-2 text-xs text-slate-300">
                  <ZoomIn className="h-4 w-4 text-sky-400" />
                  <input
                    type="range"
                    min="1"
                    max="2.5"
                    step="0.05"
                    value={zoom}
                    onChange={(e) => setZoom(parseFloat(e.target.value))}
                    className="w-28 accent-emerald-500"
                  />
                  <span>{Math.round(zoom * 100)}%</span>
                </label>
              </div>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileSelect(file);
            }}
          />

          {error && <p className="mt-4 text-xs font-medium text-rose-400">{error}</p>}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-[#0B0F19] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-emerald-500/50"
            >
              <Upload className="h-3.5 w-3.5" />
              {imageEl ? "Elegir otra imagen" : "Explorar dispositivo"}
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-400 hover:text-slate-100"
              >
                Cancelar
              </button>
              <button
                type="button"
                disabled={!selectedFile || uploading}
                onClick={handleUpload}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Optimizando y subiendo...
                  </>
                ) : (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Aplicar imagen
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
