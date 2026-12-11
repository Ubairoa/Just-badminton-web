import { NextResponse } from "next/server";
import {
  createSessionToken,
  getAdminCookieOptions,
  verifyAdminCredentials,
} from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };

    const username = typeof body.username === "string" ? body.username : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!username.trim() || !password) {
      return NextResponse.json(
        { error: "Introduce tu usuario y contraseña." },
        { status: 400 }
      );
    }

    const result = verifyAdminCredentials(username, password);
    if (!result.configured) {
      return NextResponse.json(
        {
          error:
            "Las variables ADMIN_USERNAME y ADMIN_PASSWORD no están configuradas en el servidor.",
        },
        { status: 500 }
      );
    }

    if (!result.valid) {
      return NextResponse.json(
        { error: "Usuario o contraseña incorrectos." },
        { status: 401 }
      );
    }

    const token = createSessionToken(username.trim());
    const response = NextResponse.json({
      authenticated: true,
      username: username.trim(),
    });
    response.cookies.set({
      ...getAdminCookieOptions(),
      value: token,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: "No se pudo procesar la solicitud de acceso." },
      { status: 400 }
    );
  }
}
