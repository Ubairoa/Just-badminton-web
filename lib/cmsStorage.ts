import fs from "fs/promises";
import path from "path";
import type { CmsData, StorageBackend } from "@/types/cms";
import { mergeWithDefaults } from "./defaultCmsData";

const LOCAL_OVERRIDES_PATH = path.join(process.cwd(), "data", "cms-overrides.json");
const KV_KEY = "just-badminton:cms-data";
const SUPABASE_TABLE = "cms_state";
const SUPABASE_ROW_ID = "just-badminton";

export function detectStorageBackend(): StorageBackend {
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return "supabase";
  }
  if (
    (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) ||
    (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN)
  ) {
    return "vercel-kv";
  }
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return "vercel-blob";
  }
  return "local-json";
}

function getKvConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || "";
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || "";
  return { url: url.replace(/\/$/, ""), token };
}

async function readFromSupabase(): Promise<Partial<CmsData> | null> {
  const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const res = await fetch(
    `${baseUrl}/rest/v1/${SUPABASE_TABLE}?id=eq.${SUPABASE_ROW_ID}&select=payload`,
    {
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
      },
      cache: "no-store",
    }
  );
  if (!res.ok) return null;
  const rows = (await res.json()) as Array<{ payload?: Partial<CmsData> }>;
  return rows[0]?.payload ?? null;
}

async function writeToSupabase(data: CmsData): Promise<void> {
  const baseUrl = process.env.SUPABASE_URL!.replace(/\/$/, "");
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const res = await fetch(`${baseUrl}/rest/v1/${SUPABASE_TABLE}`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "resolution=merge-duplicates",
    },
    body: JSON.stringify({
      id: SUPABASE_ROW_ID,
      payload: data,
      updated_at: new Date().toISOString(),
    }),
  });
  if (!res.ok) {
    throw new Error(`Error al guardar en Supabase (${res.status})`);
  }
}

async function readFromKv(): Promise<Partial<CmsData> | null> {
  const { url, token } = getKvConfig();
  const res = await fetch(`${url}/get/${encodeURIComponent(KV_KEY)}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!res.ok) return null;
  const json = (await res.json()) as { result?: string | Partial<CmsData> | null };
  if (!json.result) return null;
  return typeof json.result === "string"
    ? (JSON.parse(json.result) as Partial<CmsData>)
    : json.result;
}

async function writeToKv(data: CmsData): Promise<void> {
  const { url, token } = getKvConfig();
  const res = await fetch(`${url}/set/${encodeURIComponent(KV_KEY)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(JSON.stringify(data)),
  });
  if (!res.ok) {
    throw new Error(`Error al guardar en Vercel KV (${res.status})`);
  }
}

async function readFromVercelBlob(): Promise<Partial<CmsData> | null> {
  const token = process.env.BLOB_READ_WRITE_TOKEN!;
  const listRes = await fetch(
    `https://blob.vercel-storage.com?prefix=${encodeURIComponent("cms-overrides.json")}`,
    {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    }
  );
  if (!listRes.ok) return null;
  const list = (await listRes.json()) as { blobs?: Array<{ url: string }> };
  const blobUrl = list.blobs?.[0]?.url;
  if (!blobUrl) return null;

  const dataRes = await fetch(blobUrl, { cache: "no-store" });
  if (!dataRes.ok) return null;
  return (await dataRes.json()) as Partial<CmsData>;
}

async function writeToVercelBlob(data: CmsData): Promise<void> {
  const token = process.env.BLOB_READ_WRITE_TOKEN!;
  const res = await fetch("https://blob.vercel-storage.com/cms-overrides.json", {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "content-type": "application/json",
      "x-add-random-suffix": "0",
    },
    body: JSON.stringify(data, null, 2),
  });
  if (!res.ok) {
    throw new Error(`Error al guardar en Vercel Blob (${res.status})`);
  }
}

async function readFromLocalJson(): Promise<Partial<CmsData> | null> {
  try {
    const raw = await fs.readFile(LOCAL_OVERRIDES_PATH, "utf8");
    return JSON.parse(raw) as Partial<CmsData>;
  } catch {
    return null;
  }
}

async function writeToLocalJson(data: CmsData): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_OVERRIDES_PATH), { recursive: true });
  await fs.writeFile(LOCAL_OVERRIDES_PATH, JSON.stringify(data, null, 2), "utf8");
}

export async function getCmsData(): Promise<CmsData> {
  const backend = detectStorageBackend();
  let stored: Partial<CmsData> | null = null;

  try {
    if (backend === "supabase") {
      stored = await readFromSupabase();
    } else if (backend === "vercel-kv") {
      stored = await readFromKv();
    } else if (backend === "vercel-blob") {
      stored = await readFromVercelBlob();
    } else {
      stored = await readFromLocalJson();
    }
  } catch {
    stored = await readFromLocalJson();
  }

  return mergeWithDefaults(stored);
}

export async function saveCmsData(
  incoming: Partial<CmsData>
): Promise<{ data: CmsData; backend: StorageBackend }> {
  const merged: CmsData = {
    ...mergeWithDefaults(incoming),
    updatedAt: new Date().toISOString(),
  };

  const backend = detectStorageBackend();

  if (backend === "supabase") {
    await writeToSupabase(merged);
  } else if (backend === "vercel-kv") {
    await writeToKv(merged);
  } else if (backend === "vercel-blob") {
    await writeToVercelBlob(merged);
  } else {
    if (process.env.VERCEL === "1") {
      throw new Error(
        "En producción (Vercel) configura Vercel KV, Vercel Blob o Supabase en las variables de entorno para persistir cambios."
      );
    }
    await writeToLocalJson(merged);
  }

  return { data: merged, backend };
}
