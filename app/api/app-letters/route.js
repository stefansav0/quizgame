
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Letter from "@/models/Letter";

export const runtime = "nodejs";

const allowedOrigins = [
  "https://www.getknowify.com",
  "https://getknowify.com",
  "http://localhost:8081",
  "http://127.0.0.1:8081",
];

function getHeaders(request) {
  const origin = request.headers.get("origin");

  const headers = new Headers({
    "Cache-Control": "no-store",
    Vary: "Origin",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
  });

  if (origin && allowedOrigins.includes(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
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

  if (origin && !allowedOrigins.includes(origin)) {
    return respond(
      request,
      { success: false, error: "Origin not allowed." },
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

    if (origin && !allowedOrigins.includes(origin)) {
      return respond(
        request,
        { success: false, error: "Origin not allowed." },
        403
      );
    }

    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return respond(
        request,
        { success: false, error: "Invalid request." },
        400
      );
    }

    const senderName =
      typeof body.senderName === "string"
        ? body.senderName.trim()
        : "";

    const recipientName =
      typeof body.recipientName === "string"
        ? body.recipientName.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    const allowedThemes = [
      "purple",
      "rose",
      "lavender",
      "sunshine",
      "mint",
    ];

    const theme = allowedThemes.includes(body.theme)
      ? body.theme
      : "purple";

    if (
      !senderName ||
      senderName.length > 60 ||
      !recipientName ||
      recipientName.length > 60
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

    if (message.length < 10 || message.length > 3000) {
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

    const letter = await Letter.create({
      senderName,
      recipientName,
      message,
      theme,
    });

    const letterId = letter._id.toString();

    return respond(
      request,
      {
        success: true,
        letterId,
        shareId: letterId,
        shareUrl:
          `https://www.getknowify.com/letters/${letterId}`,
      },
      201
    );
  } catch (error) {
    console.error("Secret Letter creation error:", error);

    return respond(
      request,
      {
        success: false,
        error: "Unable to create secret letter.",
      },
      500
    );
  }
}
