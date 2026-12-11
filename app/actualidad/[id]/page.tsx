import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock, MapPin } from "lucide-react";
import { Logo } from "@/components/Logo";
import { getCmsData } from "@/lib/cmsStorage";
import { sanitizeRichHtml } from "@/lib/sanitizeHtml";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ id: string }>;
}

function stripTags(value: string): string {
  return value.replace(/<[^>]+>/g, "").trim();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const cmsData = await getCmsData();
  const article = cmsData.news.find((item) => item.id === id);

  if (!article) {
    return {
      title: `Actualidad | ${cmsData.clubInfo.name}`,
    };
  }

  return {
    title: `${stripTags(article.title)} | ${cmsData.clubInfo.name}`,
    description: stripTags(article.excerpt),
  };
}

export default async function NewsArticlePage({ params }: PageProps) {
  const { id } = await params;
  const cmsData = await getCmsData();
  const article = cmsData.news.find((item) => item.id === id);

  if (!article) {
    notFound();
  }

  const relatedNews = cmsData.news.filter((item) => item.id !== article.id);
  const isLocalOrData =
    article.imageUrl.startsWith("data:") || article.imageUrl.startsWith("/uploads/");

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-800/90 bg-[#0B0F19]/90 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <Logo logoImageUrl={cmsData.clubInfo.logoImageUrl} />
          </Link>
          <Link
            href="/#competicion"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#131B2E] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-emerald-500/50 hover:text-emerald-300 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al club
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300"
            dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(article.category) }}
          />
          <span
            className="rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold text-sky-300"
            dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(article.tag) }}
          />
        </div>

        <h1
          className="font-display mt-5 text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl sm:leading-tight"
          dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(article.title) }}
        />

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
          <span className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4 text-emerald-400" />
            <span dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(article.date) }} />
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-lime-400" />
            {article.readTime}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 text-sky-400" />
            {article.location}
          </span>
        </div>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-slate-800 bg-[#131B2E]">
          <Image
            src={article.imageUrl}
            alt={stripTags(article.title)}
            fill
            priority
            unoptimized={isLocalOrData}
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <article className="mt-10 space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
          {article.content.map((paragraph, idx) => (
            <p
              key={idx}
              dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(paragraph) }}
            />
          ))}
        </article>

        <section className="mt-10 rounded-3xl border border-emerald-500/30 bg-[#131B2E] p-6 sm:p-8">
          <h2 className="font-display text-lg font-bold text-slate-50 sm:text-xl">
            Puntos destacados
          </h2>
          <ul className="mt-4 space-y-3">
            {article.highlights.map((highlight, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-200 sm:text-base"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-6">
            <Link
              href="/#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400"
            >
              Apúntate a una clase de prueba
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#grupos"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-[#0B0F19] px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              Ver grupos y horarios
            </Link>
          </div>
        </section>

        {relatedNews.length > 0 && (
          <section className="mt-14 border-t border-slate-800 pt-10">
            <h2 className="font-display text-xl font-bold text-slate-50">
              Otras noticias del club
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {relatedNews.map((item) => (
                <Link
                  key={item.id}
                  href={`/actualidad/${item.id}`}
                  className="group rounded-2xl border border-slate-800 bg-[#131B2E] p-5 transition-colors hover:border-emerald-500/45"
                >
                  <span className="text-xs font-semibold text-emerald-400">
                    {stripTags(item.category)}
                  </span>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-slate-100 group-hover:text-emerald-300">
                    {stripTags(item.title)}
                  </h3>
                  <p className="mt-2 text-sm text-slate-400">{stripTags(item.excerpt)}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
