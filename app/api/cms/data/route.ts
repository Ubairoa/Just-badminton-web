import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getCmsData, saveCmsData } from "@/lib/cmsStorage";
import { getDefaultCmsData } from "@/lib/defaultCmsData";
import type { CmsData } from "@/types/cms";

export async function GET() {
  const data = await getCmsData();
  return NextResponse.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      data?: Partial<CmsData>;
      reset?: boolean;
    };

    const payload = body.reset ? getDefaultCmsData() : body.data;
    if (!payload) {
      return NextResponse.json({ error: "Datos vacíos." }, { status: 400 });
    }

    const result = await saveCmsData(payload);
    revalidatePath("/", "layout");
    revalidatePath("/actualidad/[id]", "page");

    return NextResponse.json({
      ok: true,
      backend: result.backend,
      data: result.data,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error al guardar los cambios del CMS.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
