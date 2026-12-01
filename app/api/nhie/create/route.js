
import { NextResponse } from "next/server";
import { randomBytes, createHash } from "node:crypto";

import { connectDB } from "@/lib/mongodb";
import NhieQuiz from "@/models/NhieQuiz";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ==========================================
// CONFIGURATION
// ==========================================

const TOTAL_QUESTIONS = 10;

const VALID_ANSWERS = new Set([
  "I Have",
  "Never",
]);

// ==========================================
// CORS CONFIGURATION
// ==========================================

// Only allow trusted origins to access the
// API from a browser.
//
// localhost:8081 = Expo Web development
// localhost:3000 = Next.js local development
// www.getknowify.com = Live website

const ALLOWED_ORIGINS = new Set([
  "https://www.getknowify.com",
  "https://getknowify.com",

  "http://localhost:8081",
  "http://127.0.0.1:8081",

  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function getCorsHeaders(request) {
  const origin = request.headers.get("origin");

  const headers = new Headers();

  // Never cache responses containing
  // challenge ownership credentials.
  headers.set("Cache-Control", "no-store");

  // Responses differ according to origin.
  headers.set("Vary", "Origin");

  // Prevent exposing responses to unknown
  // browser origins.
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers.set(
      "Access-Control-Allow-Origin",
      origin
    );

    headers.set(
      "Access-Control-Allow-Methods",
      "POST, OPTIONS"
    );

    headers.set(
      "Access-Control-Allow-Headers",
      "Content-Type, Accept, x-owner-token"
    );

    headers.set(
      "Access-Control-Max-Age",
      "3600"
    );
  }

  return headers;
}

// ==========================================
// JSON RESPONSE HELPER
// ==========================================

function jsonResponse(
  request,
  data,
  status = 200
) {
  return NextResponse.json(data, {
    status,
    headers: getCorsHeaders(request),
  });
}

// ==========================================
// OPTIONS — CORS PREFLIGHT
// ==========================================

// Browser sends an OPTIONS request before
// cross-origin JSON POST requests.
//
// Without this handler, Expo Web may fail
// before POST is executed.

export async function OPTIONS(request) {
  const origin = request.headers.get("origin");

  if (
    origin &&
    !ALLOWED_ORIGINS.has(origin)
  ) {
    return jsonResponse(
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
    headers: getCorsHeaders(request),
  });
}

// ==========================================
// POST — CREATE NHIE CHALLENGE
// ==========================================

export async function POST(req) {
  try {
    // --------------------------------------
    // 1. CHECK REQUEST ORIGIN
    // --------------------------------------

    const origin = req.headers.get("origin");

    if (
      origin &&
      !ALLOWED_ORIGINS.has(origin)
    ) {
      return jsonResponse(
        req,
        {
          success: false,
          error: "Origin not allowed.",
        },
        403
      );
    }

    // --------------------------------------
    // 2. PARSE REQUEST BODY
    // --------------------------------------

    let body;

    try {
      body = await req.json();
    } catch {
      return jsonResponse(
        req,
        {
          success: false,
          error: "Invalid JSON request body.",
        },
        400
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return jsonResponse(
        req,
        {
          success: false,
          error: "Invalid request data.",
        },
        400
      );
    }

    // --------------------------------------
    // 3. VALIDATE CREATOR NAME
    // --------------------------------------

    const creatorName =
      typeof body.creatorName === "string"
        ? body.creatorName.trim()
        : "";

    if (
      !creatorName ||
      creatorName.length > 80
    ) {
      return jsonResponse(
        req,
        {
          success: false,
          error: "Enter a valid creator name.",
        },
        400
      );
    }

    // --------------------------------------
    // 4. VALIDATE QUESTION COUNT
    // --------------------------------------

    if (
      !Array.isArray(body.questions) ||
      body.questions.length !== TOTAL_QUESTIONS
    ) {
      return jsonResponse(
        req,
        {
          success: false,
          error:
            "Exactly 10 questions are required.",
        },
        400
      );
    }

    // --------------------------------------
    // 5. VALIDATE ALL QUESTIONS
    // --------------------------------------

    const questionIds = new Set();
    const questions = [];

    for (const question of body.questions) {
      const id = question?.id;

      const statement =
        typeof question?.statement === "string"
          ? question.statement.trim()
          : "";

      const creatorAnswer =
        question?.creatorAnswer;

      if (
        !Number.isInteger(id) ||
        id < 1 ||
        id > TOTAL_QUESTIONS ||
        questionIds.has(id) ||
        !statement ||
        statement.length > 500 ||
        !VALID_ANSWERS.has(creatorAnswer)
      ) {
        return jsonResponse(
          req,
          {
            success: false,
            error:
              "One or more questions are invalid.",
          },
          400
        );
      }

      questionIds.add(id);

      questions.push({
        id,
        statement,
        creatorAnswer,

        bgColor:
          typeof question.bgColor === "string" &&
          /^#[0-9a-fA-F]{6}$/.test(
            question.bgColor
          )
            ? question.bgColor
            : "#D1FAE5",
      });
    }

    // --------------------------------------
    // 6. GENERATE SECURE OWNER TOKEN
    // --------------------------------------

    // 32 random bytes -> 64 hexadecimal
    // characters.

    const ownerToken = randomBytes(32)
      .toString("hex");

    // Only the SHA-256 hash is stored
    // in MongoDB.

    const ownerTokenHash = createHash("sha256")
      .update(ownerToken)
      .digest("hex");

    // --------------------------------------
    // 7. CONNECT TO MONGODB
    // --------------------------------------

    await connectDB();

    // --------------------------------------
    // 8. SAVE CHALLENGE
    // --------------------------------------

    const newQuiz = await NhieQuiz.create({
      creatorName,

      quizTitle:
        `${creatorName}'s Never Have I Ever 👀`,

      location:
        typeof body.location === "string"
          ? body.location.trim().slice(0, 100)
          : "",

      language:
        typeof body.language === "string"
          ? body.language.trim().slice(0, 30)
          : "",

      questions,

      attempts: [],

      ownerTokenHash,
    });

    // --------------------------------------
    // 9. RETURN SUCCESS
    // --------------------------------------

    return jsonResponse(
      req,
      {
        success: true,
        quizId: newQuiz._id.toString(),

        // Return the token only once.
        // The app securely stores it.
        ownerToken,
      },
      201
    );
  } catch (error) {
    console.error(
      "NHIE creation error:",
      error
    );

    // --------------------------------------
    // 10. HANDLE SERVER ERRORS
    // --------------------------------------

    return jsonResponse(
      req,
      {
        success: false,
        error:
          "Failed to create NHIE quiz.",
      },
      500
    );
  }
}
