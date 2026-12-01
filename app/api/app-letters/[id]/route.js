
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Letter from "@/models/Letter";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const allowedOrigins = [
  "https://www.getknowify.com",
  "https://getknowify.com",
  "http://localhost:8081",
  "http://127.0.0.1:8081",
];

function getHeaders(request) {
  const origin = request.headers.get("origin");

  const headers = new Headers({
    "Cache-Control": "private, no-store",
    Vary: "Origin",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Accept, Content-Type",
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

export async function GET(request, { params }) {
  try {
    const origin = request.headers.get("origin");

    if (origin && !allowedOrigins.includes(origin)) {
      return respond(
        request,
        { success: false, error: "Origin not allowed." },
        403
      );
    }

    const { id } = await params;

    if (!/^[a-f0-9]{24}$/i.test(id || "")) {
      return respond(
        request,
        { success: false, error: "Invalid letter ID." },
        400
      );
    }

    await connectDB();

    const letter = await Letter.findById(id)
      .select("senderName recipientName message theme createdAt")
      .lean();

    if (!letter) {
      return respond(
        request,
        { success: false, error: "Letter not found." },
        404
      );
    }

    return respond(request, {
      success: true,
      letter: {
        shareId: letter._id.toString(),
        fromName: letter.senderName,
        toName: letter.recipientName,
        message: letter.message,
        theme: letter.theme || "purple",
        createdAt: letter.createdAt,
      },
    });
  } catch (error) {
    console.error("Secret Letter read error:", error);

    return respond(
      request,
      {
        success: false,
        error: "Unable to open letter.",
      },
      500
    );
  }
}
