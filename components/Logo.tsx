"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { ImageCropModal } from "./cms/ImageCropModal";

interface LogoProps {
  className?: string;
  compact?: boolean;
  logoImageUrl?: string;
  editable?: boolean;
  onChangeLogo?: (nextUrl: string) => void;
}

export function Logo({
  className = "",
  compact = false,
  logoImageUrl,
  editable = false,
  onChangeLogo,
}: LogoProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
        <span className="relative flex h-[38px] w-[38px] shrink-0 items-center justify-center overflow-hidden rounded-[10px]">
          {logoImageUrl ? (
            <Image
              src={logoImageUrl}
              alt="Logo Just_Badminton"
              fill
              unoptimized={logoImageUrl.startsWith("data:") || logoImageUrl.startsWith("/uploads/")}
              sizes="38px"
              className="object-cover"
            />
          ) : (
            <svg
              width="38"
              height="38"
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect
                x="1.5"
                y="1.5"
                width="37"
                height="37"
                rx="10"
                fill="#131B2E"
                stroke="#1E293B"
                strokeWidth="1.5"
              />
              <path
                d="M11 11L23.5 23.5M18 9L25.5 21.5M9 18L21.5 25.5"
                stroke="#10B981"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M11.5 16.5L16.5 11.5M15 20L20 15"
                stroke="#84CC16"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
              <path
                d="M22.5 22.5L26.2 26.2C27.9 27.9 27.9 30.6 26.2 32.3C24.5 34 21.8 34 20.1 32.3L16.4 28.6"
                fill="#F8FAFC"
                fillOpacity="0.08"
              />
              <circle cx="27.2" cy="27.2" r="4.2" fill="#10B981" />
              <circle cx="28.3" cy="26.1" r="1.3" fill="#F8FAFC" />
              <path
                d="M23 23L26.5 19.5"
                stroke="#38BDF8"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}

          {editable && onChangeLogo && (
            <button
              type="button"
              data-cms-ui="true"
              title="Cambiar logo"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setModalOpen(true);
              }}
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/65 text-emerald-400 opacity-0 transition-opacity hover:opacity-100"
            >
              <ImagePlus className="h-4 w-4" />
            </button>
          )}
        </span>

        {!compact && (
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-extrabold tracking-tight text-slate-50 sm:text-xl">
              Just<span className="text-emerald-400">_</span>Badminton
            </span>
            <span className="mt-0.5 text-[10px] font-semibold tracking-[0.2em] text-sky-400 uppercase">
              Vitoria-Gasteiz
            </span>
          </span>
        )}
      </span>

      {editable && onChangeLogo && (
        <ImageCropModal
          open={modalOpen}
          currentUrl={logoImageUrl}
          defaultAspect="1:1"
          onClose={() => setModalOpen(false)}
          onUploaded={onChangeLogo}
        />
      )}
    </>
  );
}
