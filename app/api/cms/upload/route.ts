import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
]);

function safeSlug(filename: string): string {
  return filename
    .replace(/\.[^/.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "imagen";
}

function extForMime(mime: string): string {
  switch (mime) {
    case "image/webp":
      return "webp";
    case "image/png":
      return "png";
    case "image/avif":
      return "avif";
    case "image/svg+xml":
      return "svg";
    default:
      return "jpg";
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No se recibió ninguna imagen." }, { status: 400 });
    }

    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        { error: "Formato no permitido. Usa JPG, PNG, WebP, AVIF o SVG." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "La imagen supera el límite de 5 MB." },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = `${Date.now()}-${safeSlug(file.name)}.${extForMime(file.type)}`;

    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const bucket = process.env.SUPABASE_STORAGE_BUCKET || "cms-media";
      const baseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
      const uploadRes = await fetch(
        `${baseUrl}/storage/v1/object/${bucket}/uploads/${fileName}`,
        {
          method: "POST",
          headers: {
            apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
            "Content-Type": file.type,
            "x-upsert": "true",
          },
          body: buffer,
        }
      );

      if (!uploadRes.ok) {
        throw new Error(`Error al subir imagen a Supabase Storage (${uploadRes.status})`);
      }

      return NextResponse.json({
        url: `${baseUrl}/storage/v1/object/public/${bucket}/uploads/${fileName}`,
        storage: "supabase",
      });
    }

    if (process.env.BLOB_READ_WRITE_TOKEN) {
      const blobRes = await fetch(
        `https://blob.vercel-storage.com/uploads/${fileName}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
            "content-type": file.type,
            "x-add-random-suffix": "1",
          },
          body: buffer,
        }
      );

      if (!blobRes.ok) {
        throw new Error(`Error al subir imagen a Vercel Blob (${blobRes.status})`);
      }

      const blobJson = (await blobRes.json()) as { url: string };
      return NextResponse.json({
        url: blobJson.url,
        storage: "vercel-blob",
      });
    }

    if (process.env.VERCEL === "1") {
      const dataUrl = `data:${file.type};base64,${buffer.toString("base64")}`;
      return NextResponse.json({
        url: dataUrl,
        storage: "inline-data",
        notice:
          "Configura BLOB_READ_WRITE_TOKEN o SUPABASE_URL en Vercel para guardar imágenes en almacenamiento externo.",
      });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });
    await fs.writeFile(path.join(uploadsDir, fileName), buffer);

    return NextResponse.json({
      url: `/uploads/${fileName}`,
      storage: "local-public",
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error al subir la imagen.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
