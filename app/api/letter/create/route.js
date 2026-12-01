
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Letter from "@/models/Letter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_ORIGINS = new Set([
  "https://www.getknowify.com",
  "https://getknowify.com",
  "http://localhost:8081",
  "http://127.0.0.1:8081",
]);

function getHeaders(request) {
  const origin = request.headers.get("origin");

  const headers = new Headers({
    "Cache-Control": "no-store",
    Vary: "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
    "Access-Control-Max-Age": "600",
  });

  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers.set(
      "Access-Control-Allow-Origin",
      origin
    );
  }

  return headers;
}

function respond(request, data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: getHeaders(request),
  });
}

export async function OPTIONS(request) {
  const origin = request.headers.get("origin");

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return respond(
      request,
      {
        success: false,
        error: "Origin not allowed.",
      },
      403
    );
  }

  return new Response(null, {
    status: 204,
    headers: getHeaders(request),
  });
}

export async function POST(request) {
  try {
    const origin = request.headers.get("origin");

    if (origin && !ALLOWED_ORIGINS.has(origin)) {
      return respond(
        request,
        {
          success: false,
          error: "Origin not allowed.",
        },
        403
      );
    }

    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return respond(
        request,
        {
          success: false,
          error: "Invalid request.",
        },
        400
      );
    }

    const recipientName =
      typeof body.recipientName === "string"
        ? body.recipientName.trim()
        : "";

    const senderName =
      typeof body.senderName === "string"
        ? body.senderName.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    const theme =
      typeof body.theme === "string" &&
      /^[a-z0-9-]{1,40}$/i.test(body.theme)
        ? body.theme
        : "purple";

    if (
      !recipientName ||
      recipientName.length > 60 ||
      !senderName ||
      senderName.length > 60
    ) {
      return respond(
        request,
        {
          success: false,
          error: "Enter valid sender and recipient names.",
        },
        400
      );
    }

    if (
      message.length < 10 ||
      message.length > 3000
    ) {
      return respond(
        request,
        {
          success: false,
          error: "Letter must contain 10–3000 characters.",
        },
        400
      );
    }

    await connectDB();

    // Uses your existing Letter model.
    const newLetter = await Letter.create({
      recipientName,
      senderName,
      message,
      theme,
    });

    // Keep the same response as your website.
    return respond(
      request,
      {
        success: true,
        letterId: newLetter._id.toString(),
      },
      201
    );
  } catch (error) {
    console.error("Letter Save Error:", error);

    return respond(
      request,
      {
        success: false,
        error: "Failed to seal the letter. Please try again.",
      },
      500
    );
  }
}
