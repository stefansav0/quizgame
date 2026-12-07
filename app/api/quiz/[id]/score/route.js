
import { connectDB } from "@/lib/mongodb";
import Quiz from "@/models/Quiz";
import Score from "@/models/Score";
import mongoose from "mongoose";
import { NextResponse } from "next/server";

const json = (data, status = 200) =>
  NextResponse.json(data, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

async function getLeaderboard(quizId) {
  return Score.find({ quizId })
    .sort({ score: -1, createdAt: 1 })
    .limit(50)
    .select("playerName score totalQuestions createdAt")
    .lean();
}

export async function POST(request, { params }) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return json({ error: "Invalid quiz ID" }, 400);
    }

    let body;

    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid JSON body" }, 400);
    }

    const playerName =
      typeof body?.playerName === "string"
        ? body.playerName.trim()
        : "";

    if (playerName.length < 1 || playerName.length > 40) {
      return json(
        { error: "Enter a name between 1 and 40 characters" },
        400
      );
    }

    await connectDB();

    const quiz = await Quiz.findById(id).lean();

    if (!quiz) {
      return json({ error: "Quiz not found" }, 404);
    }

    const questions = Array.isArray(quiz.questions)
      ? quiz.questions
      : [];

    const selectedAnswers = body.selectedAnswers;

    if (
      questions.length === 0 ||
      !Array.isArray(selectedAnswers) ||
      selectedAnswers.length !== questions.length
    ) {
      return json(
        { error: "Invalid or incomplete answers" },
        400
      );
    }

    const validAnswers = selectedAnswers.every(
      (answer, index) =>
        Number.isInteger(answer) &&
        answer >= 0 &&
        Array.isArray(questions[index]?.options) &&
        answer < questions[index].options.length
    );

    if (!validAnswers) {
      return json(
        { error: "One or more selected answers are invalid" },
        400
      );
    }

    // Calculate the score on the server.
    // Never trust the score provided by the browser.
    const score = questions.reduce(
      (total, question, index) =>
        total +
        (selectedAnswers[index] === question.correctAnswer
          ? 1
          : 0),
      0
    );

    const savedScore = await Score.create({
      quizId: quiz._id,
      playerName,
      score,
      totalQuestions: questions.length,
      selectedAnswers,
    });

    // Return leaderboard in the same API response.
    // A leaderboard error must not invalidate a saved score.
    let scores = null;

    try {
      scores = await getLeaderboard(quiz._id);
    } catch (error) {
      console.error(
        "Leaderboard after score save error:",
        error
      );
    }

    return json(
      {
        success: true,
        score: savedScore.score,
        totalQuestions: savedScore.totalQuestions,
        scoreId: savedScore._id.toString(),
        scores,
        leaderboardAvailable: scores !== null,
      },
      201
    );
  } catch (error) {
    console.error("Score save error:", error);

    return json(
      { error: "Unable to save your score" },
      500
    );
  }
}

// GET remains available for manual leaderboard refresh
// and returning players.
export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return json({ error: "Invalid quiz ID" }, 400);
    }

    await connectDB();

    const scores = await getLeaderboard(id);

    return json({
      success: true,
      scores,
    });
  } catch (error) {
    console.error("Score fetch error:", error);

    return json(
      { error: "Unable to load leaderboard" },
      500
    );
  }
}
