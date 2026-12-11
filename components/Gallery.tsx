"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, ChevronLeft, ChevronRight, Expand, Plus, Trash2, X } from "lucide-react";
import { GALLERY_CATEGORIES } from "@/data/clubData";
import type { GalleryCategory, GalleryItem } from "@/types/club";
import { useCms } from "./cms/CmsContext";
import { EditableImage } from "./cms/EditableImage";
import { EditableText } from "./cms/EditableText";
import { ImageCropModal } from "./cms/ImageCropModal";

export function Gallery() {
  const { data, editMode, updateData } = useCms();
  const { gallery, sectionCopy } = data;
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("Todas");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [addPhotoModalOpen, setAddPhotoModalOpen] = useState(false);

  const filteredItems =
    activeCategory === "Todas"
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxIndex(null);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleSelectCategory = (category: GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const goPrev = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  };

  const goNext = () => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  };

  const updatePhoto = (id: string, patch: Partial<GalleryItem>) => {
    updateData((prev) => ({
      ...prev,
      gallery: prev.gallery.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const handleAddPhoto = (url: string) => {
    const newCategory: GalleryItem["category"] =
      activeCategory === "Todas" ? "Entrenamientos" : activeCategory;
    const nextItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: "Nueva foto del club",
      caption: "Haz clic en el título o descripción en Modo Edición para personalizarla.",
      category: newCategory,
      imageUrl: url,
      aspect: "square",
    };
    updateData((prev) => ({
      ...prev,
      gallery: [nextItem, ...prev.gallery],
    }));
  };

  const handleRemovePhoto = (id: string) => {
    updateData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((item) => item.id !== id),
    }));
    setLightboxIndex(null);
  };

  return (
    <section id="galeria" data-component="Gallery" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-400 uppercase">
              <Camera className="h-3.5 w-3.5" />
              <EditableText
                multiline={false}
                value={sectionCopy.galleryBadge}
                onChange={(val) =>
                  updateData((prev) => ({
                    ...prev,
                    sectionCopy: { ...prev.sectionCopy, galleryBadge: val },
                  }))
                }
              />
            </span>
            <EditableText
              as="h2"
              multiline={false}
              value={sectionCopy.galleryTitle}
              className="font-display mt-4 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, galleryTitle: val },
                }))
              }
            />
            <EditableText
              as="p"
              value={sectionCopy.galleryDescription}
              className="mt-4 text-base text-slate-400 sm:text-lg"
              onChange={(val) =>
                updateData((prev) => ({
                  ...prev,
                  sectionCopy: { ...prev.sectionCopy, galleryDescription: val },
                }))
              }
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {editMode && (
              <button
                type="button"
                data-cms-ui="true"
                onClick={() => setAddPhotoModalOpen(true)}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />
                Añadir foto
              </button>
            )}

            <div
              role="tablist"
              aria-label="Filtrar fotografías de la galería"
              className="flex flex-wrap gap-2 rounded-2xl border border-slate-800 bg-[#131B2E]/90 p-1.5"
            >
              {GALLERY_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectCategory(category)}
                    className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? "bg-emerald-500 text-slate-950"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.28 }}
                onClick={() => {
                  if (!editMode) setLightboxIndex(index);
                }}
                className={`group relative overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] text-left transition-colors hover:border-emerald-500/50 ${
                  editMode ? "" : "cursor-pointer"
                } ${
                  item.aspect === "wide" && activeCategory === "Todas"
                    ? "sm:col-span-2 lg:col-span-2"
                    : ""
                }`}
              >
                {editMode && (
                  <button
                    type="button"
                    data-cms-ui="true"
                    title="Eliminar fotografía"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemovePhoto(item.id);
                    }}
                    className="absolute top-3 right-3 z-30 inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-500/40 bg-[#0B0F19]/90 px-2.5 py-1 text-xs font-semibold text-rose-300 backdrop-blur-md hover:bg-rose-500 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Eliminar
                  </button>
                )}

                <div className="relative h-64 w-full overflow-hidden sm:h-72">
                  <EditableImage
                    src={item.imageUrl}
                    alt={item.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    aspect={item.aspect === "wide" ? "16:9" : "4:3"}
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    onChange={(url) => updatePhoto(item.id, { imageUrl: url })}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/90 via-[#0B0F19]/20 to-transparent" />

                  <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                    <span className="rounded-full bg-[#0B0F19]/85 px-3 py-1 text-xs font-semibold text-sky-300 backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>

                  {!editMode && (
                    <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B0F19]/80 text-slate-200 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4 text-emerald-400" />
                    </div>
                  )}

                  <div className="absolute right-5 bottom-5 left-5 z-20">
                    <EditableText
                      as="h3"
                      multiline={false}
                      value={item.title}
                      className="font-display text-lg font-bold text-slate-50"
                      onChange={(val) => updatePhoto(item.id, { title: val })}
                    />
                    <EditableText
                      as="p"
                      value={item.caption}
                      className="mt-1 line-clamp-2 text-xs text-slate-300 sm:text-sm"
                      onChange={(val) => updatePhoto(item.id, { caption: val })}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ImageCropModal
        open={addPhotoModalOpen}
        defaultAspect="4:3"
        onClose={() => setAddPhotoModalOpen(false)}
        onUploaded={handleAddPhoto}
      />

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E] shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Cerrar galería"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-[#0B0F19]/90 text-slate-200 transition-colors hover:border-emerald-400 hover:text-emerald-400"
              >
                <X className="h-5 w-5" />
              </button>

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Imagen anterior"
                    className="absolute top-1/2 left-4 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-[#0B0F19]/85 text-slate-100 backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-emerald-400"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Imagen siguiente"
                    className="absolute top-1/2 right-4 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-[#0B0F19]/85 text-slate-100 backdrop-blur-md transition-colors hover:border-emerald-400 hover:text-emerald-400"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}

              <div className="relative aspect-[16/10] w-full bg-[#0B0F19]">
                <Image
                  src={activePhoto.imageUrl}
                  alt={activePhoto.title}
                  fill
                  unoptimized={
                    activePhoto.imageUrl.startsWith("data:") ||
                    activePhoto.imageUrl.startsWith("/uploads/")
                  }
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-5">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                    {activePhoto.category}
                  </span>
                  <h3 className="font-display mt-0.5 text-xl font-bold text-slate-50">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">{activePhoto.caption}</p>
                </div>
                <span className="rounded-full border border-slate-700 bg-[#0B0F19] px-3 py-1 text-xs font-semibold text-slate-300">
                  {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
