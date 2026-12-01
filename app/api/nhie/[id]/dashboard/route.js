
import { NextResponse } from "next/server";

import {
  createHash,
  timingSafeEqual,
} from "node:crypto";

import { connectDB } from "@/lib/mongodb";
import NhieQuiz from "@/models/NhieQuiz";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// ==========================================
// CONFIGURATION
// ==========================================

const ALLOWED_ORIGINS = new Set([
  "https://www.getknowify.com",
  "https://getknowify.com",

  // Expo Web development
  "http://localhost:8081",
  "http://127.0.0.1:8081",

  // Local Next.js development
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

const VALID_OBJECT_ID = /^[a-f0-9]{24}$/i;
const VALID_TOKEN = /^[a-f0-9]{64}$/i;

// ==========================================
// CORS HEADERS
// ==========================================

function getCorsHeaders(request) {
  const origin = request.headers.get("origin");

  const headers = new Headers();

  headers.set("Cache-Control", "no-store");
  headers.set("Vary", "Origin");
  headers.set("X-Content-Type-Options", "nosniff");

  if (
    origin &&
    ALLOWED_ORIGINS.has(origin)
  ) {
    headers.set(
      "Access-Control-Allow-Origin",
      origin
    );

    headers.set(
      "Access-Control-Allow-Methods",
      "GET, OPTIONS"
    );

    headers.set(
      "Access-Control-Allow-Headers",
      "Accept, Content-Type, x-owner-token"
    );

    headers.set(
      "Access-Control-Max-Age",
      "600"
    );
  }

  return headers;
}

// ==========================================
// RESPONSE HELPER
// ==========================================

function respond(request, data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: getCorsHeaders(request),
  });
}

// ==========================================
// PREFLIGHT REQUEST
// ==========================================

export async function OPTIONS(request) {
  const origin = request.headers.get("origin");

  if (
    origin &&
    !ALLOWED_ORIGINS.has(origin)
  ) {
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
    headers: getCorsHeaders(request),
  });
}

// ==========================================
// VERIFY OWNERSHIP TOKEN
// ==========================================

function verifyOwnerToken(token, storedHash) {
  if (
    typeof token !== "string" ||
    !VALID_TOKEN.test(token) ||
    typeof storedHash !== "string" ||
    !VALID_TOKEN.test(storedHash)
  ) {
    return false;
  }

  // Hash the supplied token.
  const suppliedHash = createHash("sha256")
    .update(token)
    .digest();

  // Read the stored SHA-256 hash.
  const expectedHash = Buffer.from(
    storedHash,
    "hex"
  );

  if (
    suppliedHash.length !==
    expectedHash.length
  ) {
    return false;
  }

  // Constant-time comparison.
  return timingSafeEqual(
    suppliedHash,
    expectedHash
  );
}

// ==========================================
// FORMAT PLAYER ATTEMPTS
// ==========================================

function formatAttempts(attempts, totalQuestions) {
  if (!Array.isArray(attempts)) {
    return [];
  }

  return attempts.map((attempt, index) => {
    const rawScore = Number(attempt.score);

    const score = Number.isFinite(rawScore)
      ? Math.min(
          totalQuestions,
          Math.max(0, rawScore)
        )
      : 0;

    const detailedResults = Array.isArray(
      attempt.detailedResults
    )
      ? attempt.detailedResults.map(
          (result) => ({
            statement:
              typeof result.statement === "string"
                ? result.statement
                : "",

            guess:
              typeof result.guess === "string"
                ? result.guess
                : "",

            correctAnswer:
              typeof result.correctAnswer ===
              "string"
                ? result.correctAnswer
                : "",

            isCorrect:
              result.isCorrect === true,
          })
        )
      : [];

    return {
      id:
        attempt._id?.toString() ||
        String(index + 1),

      friendName:
        typeof attempt.friendName === "string"
          ? attempt.friendName
          : "Friend",

      score,
      totalQuestions,

      date: attempt.date || null,

      detailedResults,
    };
  });
}

// ==========================================
// CALCULATE DASHBOARD STATISTICS
// ==========================================

function calculateStats(
  formattedAttempts,
  totalQuestions
) {
  const totalPlays =
    formattedAttempts.length;

  const totalScore =
    formattedAttempts.reduce(
      (sum, attempt) =>
        sum + attempt.score,
      0
    );

  const averageScore =
    totalPlays > 0
      ? Math.round(
          (totalScore / totalPlays) * 10
        ) / 10
      : 0;

  const highestScore =
    formattedAttempts.reduce(
      (highest, attempt) =>
        Math.max(
          highest,
          attempt.score
        ),
      0
    );

  return {
    totalPlays,
    averageScore,
    highestScore,
    totalQuestions,
  };
}

// ==========================================
// SORT PLAYERS FOR LEADERBOARD
// ==========================================

function createLeaderboard(formattedAttempts) {
  return [...formattedAttempts]
    .sort((a, b) => {
      // Highest score first.
      if (b.score !== a.score) {
        return b.score - a.score;
      }

      // Earlier attempt wins a tie.
      return (
        new Date(a.date || 0).getTime() -
        new Date(b.date || 0).getTime()
      );
    })
    .slice(0, 50)
    .map(
      ({
        id,
        friendName,
        score,
        totalQuestions,
        date,
      }) => ({
        id,
        friendName,
        score,
        totalQuestions,
        date,
      })
    );
}

// ==========================================
// SORT RECENT ATTEMPTS
// ==========================================

function createRecentAttempts(
  formattedAttempts
) {
  return [...formattedAttempts]
    .sort(
      (a, b) =>
        new Date(b.date || 0).getTime() -
        new Date(a.date || 0).getTime()
    )
    .slice(0, 30);
}

// ==========================================
// GET — PRIVATE NHIE DASHBOARD
// ==========================================

export async function GET(request, { params }) {
  try {
    // --------------------------------------
    // 1. VALIDATE ORIGIN
    // --------------------------------------

    const origin =
      request.headers.get("origin");

    if (
      origin &&
      !ALLOWED_ORIGINS.has(origin)
    ) {
      return respond(
        request,
        {
          success: false,
          error: "Origin not allowed.",
        },
        403
      );
    }

    // --------------------------------------
    // 2. VALIDATE GAME ID
    // --------------------------------------

    const { id } = await params;

    if (
      typeof id !== "string" ||
      !VALID_OBJECT_ID.test(id)
    ) {
      return respond(
        request,
        {
          success: false,
          error: "Invalid game ID.",
        },
        400
      );
    }

    // --------------------------------------
    // 3. CHECK OWNERSHIP TOKEN
    // --------------------------------------

    const ownerToken =
      request.headers.get("x-owner-token");

    if (!ownerToken) {
      return respond(
        request,
        {
          success: false,
          error: "Ownership token is required.",
        },
        401
      );
    }

    if (!VALID_TOKEN.test(ownerToken)) {
      return respond(
        request,
        {
          success: false,
          error: "Invalid ownership token.",
        },
        403
      );
    }

    // --------------------------------------
    // 4. CONNECT TO MONGODB
    // --------------------------------------

    await connectDB();

    // --------------------------------------
    // 5. FETCH CHALLENGE
    // --------------------------------------

    const quiz = await NhieQuiz.findById(id)
      .select("+ownerTokenHash")
      .lean();

    if (!quiz) {
      return respond(
        request,
        {
          success: false,
          error: "Game not found.",
        },
        404
      );
    }

    // --------------------------------------
    // 6. VERIFY OWNERSHIP
    // --------------------------------------

    if (
      !verifyOwnerToken(
        ownerToken,
        quiz.ownerTokenHash
      )
    ) {
      return respond(
        request,
        {
          success: false,
          error:
            "You are not authorized to view this dashboard.",
        },
        403
      );
    }

    // --------------------------------------
    // 7. PREPARE QUESTIONS
    // --------------------------------------

    const totalQuestions =
      Array.isArray(quiz.questions)
        ? quiz.questions.length
        : 0;

    // --------------------------------------
    // 8. PREPARE PLAYER ATTEMPTS
    // --------------------------------------

    const attempts =
      Array.isArray(quiz.attempts)
        ? quiz.attempts
        : [];

    const formattedAttempts =
      formatAttempts(
        attempts,
        totalQuestions
      );

    // --------------------------------------
    // 9. CALCULATE STATISTICS
    // --------------------------------------

    const stats = calculateStats(
      formattedAttempts,
      totalQuestions
    );

    // --------------------------------------
    // 10. CREATE LEADERBOARD
    // --------------------------------------

    const leaderboard =
      createLeaderboard(
        formattedAttempts
      );

    // --------------------------------------
    // 11. RECENT ATTEMPTS
    // --------------------------------------

    const recentAttempts =
      createRecentAttempts(
        formattedAttempts
      );

    // --------------------------------------
    // 12. RETURN PRIVATE DASHBOARD
    // --------------------------------------

    return respond(
      request,
      {
        success: true,

        quizId:
          quiz._id.toString(),

        creatorName:
          quiz.creatorName,

        quizTitle:
          quiz.quizTitle,

        createdAt:
          quiz.createdAt,

        totalQuestions:
          stats.totalQuestions,

        totalPlays:
          stats.totalPlays,

        averageScore:
          stats.averageScore,

        highestScore:
          stats.highestScore,

        // Also returned for your website
        // ShareScreen compatibility.
        stats,

        leaderboard,
        recentAttempts,
      },
      200
    );
  } catch (error) {
    console.error(
      "NHIE dashboard API error:",
      error
    );

    return respond(
      request,
      {
        success: false,
        error:
          "Unable to load dashboard.",
      },
      500
    );
  }
}
