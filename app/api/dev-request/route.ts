import { execFile } from "child_process";
import fs from "fs/promises";
import path from "path";
import { promisify } from "util";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import type { DevRequestItem } from "@/types/cms";

const execFileAsync = promisify(execFile);
const PENDING_TASKS_REL = ".antigravity/pending-tasks.md";

function formatTaskMarkdown(items: DevRequestItem[]): string {
  const timestamp = new Date().toISOString();
  const blocks = items.map((item, idx) => {
    const cleanText = item.elementText.replace(/\s+/g, " ").trim().slice(0, 180) || "(sin texto)";
    return [
      `### [${timestamp}] Petición visual #${idx + 1} — \`${item.component}\``,
      "",
      `- **Instrucción:** ${item.instruction.trim()}`,
      `- **Ruta:** \`${item.pagePath}\``,
      `- **Componente React/Next:** \`${item.component}\``,
      `- **Elemento:** \`<${item.elementTag}>\``,
      `- **Selector CSS:** \`${item.selector}\``,
      `- **Texto actual:** "${cleanText}"`,
      `- **Coordenadas:** \`(x: ${Math.round(item.coordinates.x)}, y: ${Math.round(item.coordinates.y)})\``,
      `- **Viewport:** \`${item.viewport.device}\` (${item.viewport.width}x${item.viewport.height})`,
      `- **Estado:** [ ] Pendiente`,
      "",
      "---",
      "",
    ].join("\n");
  });

  return blocks.join("\n");
}

function buildClipboardPrompt(items: DevRequestItem[]): string {
  const header =
    items.length === 1
      ? "Aplica el siguiente cambio visual en el proyecto Just_Badminton:"
      : `Aplica los siguientes ${items.length} cambios visuales en el proyecto Just_Badminton:`;

  return `${header}\n\n${formatTaskMarkdown(items)}`.trim();
}

async function syncViaGitHubApi(markdownBlock: string, items: DevRequestItem[]) {
  const token = process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPO || "Ubairoa/Just-badminton-web";
  const branch = process.env.GITHUB_BRANCH || "main";

  if (!token) {
    throw new Error(
      "Falta configurar GITHUB_TOKEN en las variables de entorno de Vercel para sincronizar con GitHub."
    );
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  let existingContent =
    "# Tareas visuales pendientes para Antigravity\n\n";
  let existingSha: string | undefined;

  const getRes = await fetch(
    `https://api.github.com/repos/${repo}/contents/${PENDING_TASKS_REL}?ref=${encodeURIComponent(branch)}`,
    { headers, cache: "no-store" }
  );

  if (getRes.ok) {
    const fileJson = (await getRes.json()) as { content?: string; sha?: string };
    if (fileJson.content) {
      existingContent = Buffer.from(fileJson.content, "base64").toString("utf8");
    }
    existingSha = fileJson.sha;
  }

  const updatedContent = `${existingContent.trimEnd()}\n\n${markdownBlock}`;
  const putRes = await fetch(
    `https://api.github.com/repos/${repo}/contents/${PENDING_TASKS_REL}`,
    {
      method: "PUT",
      headers,
      body: JSON.stringify({
        message: "chore(ui-feedback): nueva petición visual",
        content: Buffer.from(updatedContent, "utf8").toString("base64"),
        branch,
        ...(existingSha ? { sha: existingSha } : {}),
      }),
    }
  );

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`Error al hacer commit en GitHub (${putRes.status}): ${errText}`);
  }

  const commitJson = (await putRes.json()) as { commit?: { html_url?: string } };

  const issueTitle =
    items.length === 1
      ? `[UI Feedback] ${items[0].component}: ${items[0].instruction.slice(0, 65)}`
      : `[UI Feedback] ${items.length} nuevas peticiones visuales`;

  const issueRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      title: issueTitle,
      body: `${markdownBlock}\n> Registrado también en \`${PENDING_TASKS_REL}\`. Ejecuta \`git pull\` en local y pídele a Antigravity que resuelva las tareas pendientes.`,
      labels: ["antigravity-task"],
    }),
  });

  let issueUrl: string | undefined;
  if (issueRes.ok) {
    const issueJson = (await issueRes.json()) as { html_url?: string };
    issueUrl = issueJson.html_url;
  }

  return {
    mode: "github-api" as const,
    commitUrl: commitJson.commit?.html_url,
    issueUrl,
  };
}

async function syncLocallyWithGit(markdownBlock: string) {
  const filePath = path.join(process.cwd(), ".antigravity", "pending-tasks.md");
  await fs.mkdir(path.dirname(filePath), { recursive: true });

  let existing = "";
  try {
    existing = await fs.readFile(filePath, "utf8");
  } catch {
    existing = "# Tareas visuales pendientes para Antigravity\n";
  }

  const nextContent = `${existing.trimEnd()}\n\n${markdownBlock}`;
  await fs.writeFile(filePath, nextContent, "utf8");

  let committed = false;
  let pushed = false;
  let gitWarning: string | undefined;

  try {
    await execFileAsync("git", ["add", PENDING_TASKS_REL], { cwd: process.cwd() });
    await execFileAsync(
      "git",
      ["commit", "-m", "chore(ui-feedback): nueva petición visual"],
      { cwd: process.cwd() }
    );
    committed = true;

    try {
      await execFileAsync("git", ["push", "origin", "main"], { cwd: process.cwd() });
      pushed = true;
    } catch (pushErr) {
      gitWarning =
        pushErr instanceof Error
          ? `Commit local creado, pero falló git push: ${pushErr.message}`
          : "Commit local creado, pero no se pudo hacer push automático.";
    }
  } catch (commitErr) {
    gitWarning =
      commitErr instanceof Error
        ? `Archivo guardado en ${PENDING_TASKS_REL}, pero falló git commit: ${commitErr.message}`
        : `Archivo guardado en ${PENDING_TASKS_REL}, sin commit automático.`;
  }

  return {
    mode: "local-git" as const,
    filePath: PENDING_TASKS_REL,
    committed,
    pushed,
    gitWarning,
  };
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "No autorizado." }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      items?: DevRequestItem[];
      item?: DevRequestItem;
    };

    const items = Array.isArray(body.items)
      ? body.items
      : body.item
        ? [body.item]
        : [];

    const validItems = items.filter((entry) => entry && entry.instruction?.trim());
    if (validItems.length === 0) {
      return NextResponse.json(
        { error: "Escribe al menos una instrucción antes de enviar." },
        { status: 400 }
      );
    }

    const markdownBlock = formatTaskMarkdown(validItems);
    const promptText = buildClipboardPrompt(validItems);
    const isVercelProd = process.env.VERCEL === "1";

    if (isVercelProd) {
      const syncResult = await syncViaGitHubApi(markdownBlock, validItems);
      return NextResponse.json({
        ok: true,
        promptText,
        ...syncResult,
      });
    }

    const localResult = await syncLocallyWithGit(markdownBlock);
    return NextResponse.json({
      ok: true,
      promptText,
      ...localResult,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Error al enviar la petición de desarrollo.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
