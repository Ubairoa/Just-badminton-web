"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { useCms } from "./CmsContext";
import { ImageCropModal, type AspectPreset } from "./ImageCropModal";

interface EditableImageProps {
  src: string;
  alt: string;
  onChange: (nextUrl: string) => void;
  className?: string;
  sizes?: string;
  priority?: boolean;
  aspect?: AspectPreset;
  label?: string;
  overlayClassName?: string;
}

export function EditableImage({
  src,
  alt,
  onChange,
  className = "",
  sizes = "100vw",
  priority = false,
  aspect = "16:9",
  label = "Cambiar imagen",
  overlayClassName = "",
}: EditableImageProps) {
  const { editMode } = useCms();
  const [modalOpen, setModalOpen] = useState(false);
  const [droppedFile, setDroppedFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const isLocalOrData = src.startsWith("data:") || src.startsWith("/uploads/");

  return (
    <>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        unoptimized={isLocalOrData}
        sizes={sizes}
        className={className}
      />

      {editMode && (
        <div
          data-cms-ui="true"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setDroppedFile(null);
            setModalOpen(true);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragOver(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragOver(false);
          }}
          onDrop={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragOver(false);
            const file = e.dataTransfer.files?.[0];
            if (file) {
              setDroppedFile(file);
              setModalOpen(true);
            }
          }}
          className={`pointer-events-auto absolute inset-0 z-20 flex cursor-pointer items-center justify-center transition-all ${
            isDragOver
              ? "bg-emerald-500/30 ring-2 ring-emerald-400"
              : "bg-black/20 hover:bg-black/45"
          } ${overlayClassName}`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/70 bg-[#0B0F19]/90 px-4 py-2 text-xs font-bold text-emerald-300 shadow-lg backdrop-blur-md">
            <ImagePlus className="h-4 w-4" />
            {isDragOver ? "Suelta la imagen aquí" : label}
          </span>
        </div>
      )}

      <ImageCropModal
        open={modalOpen}
        initialFile={droppedFile}
        currentUrl={src}
        defaultAspect={aspect}
        onClose={() => {
          setModalOpen(false);
          setDroppedFile(null);
        }}
        onUploaded={onChange}
      />
    </>
  );
}
