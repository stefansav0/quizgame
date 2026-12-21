import { NextRequest, NextResponse } from "next/server";

import { randomBytes } from "node:crypto";

import { connectDB } from "@/lib/mongodb";

import NewYearWish from "@/models/NewYearWish";

import {
  relationships,
  themes,
} from "@/components/new-year/wishes";

import {
  languages,
} from "@/components/new-year/languages";

export const runtime = "nodejs";

const SITE_URL = "https://www.getknowify.com";

function validText(value: unknown, maxLength: number) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= maxLength
  );
}

export async function POST(request: NextRequest) {
  try {
    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > 20000) {
      return NextResponse.json(
        {
          success: false,
          error: "Request is too large.",
        },
        { status: 413 }
      );
    }

    const body = await request.json().catch(() => null);

    const card = body?.card;
    const greeting = body?.greeting;

    if (!card || !greeting) {
      return NextResponse.json(
        {
          success: false,
          error: "Card information is missing.",
        },
        { status: 400 }
      );
    }

    // Validate names and greeting text

    if (
      !validText(card.sender, 35) ||
      !validText(card.receiver, 35) ||
      !validText(greeting.title, 180) ||
      !validText(greeting.surprise, 180) ||
      !validText(greeting.open, 180) ||
      !validText(greeting.from, 180) ||
      !validText(greeting.message, 500)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid greeting information.",
        },
        { status: 400 }
      );
    }

    // Validate gender

    if (!["male", "female"].includes(card.gender)) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid gender.",
        },
        { status: 400 }
      );
    }

    // Validate country

    if (
      typeof card.country !== "string" ||
      !/^[A-Z]{2}$/.test(card.country)
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid country.",
        },
        { status: 400 }
      );
    }

    // Validate language

    const validLanguage = languages.some(
      (item) => item.code === card.language
    );

    if (!validLanguage) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid language.",
        },
        { status: 400 }
      );
    }

    // Validate relationship

    const validRelationship = relationships.some(
      (item) => item.id === card.relationship
    );

    if (!validRelationship) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid relationship.",
        },
        { status: 400 }
      );
    }

    // Validate theme

    if (
      typeof card.theme !== "string" ||
      !Object.prototype.hasOwnProperty.call(
        themes,
        card.theme
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid theme.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Generate a random 16-character URL-safe ID

    const wishId = randomBytes(12).toString("base64url");

    const newWish = await NewYearWish.create({
      wishId,

      gender: card.gender,

      sender: card.sender.trim(),
      receiver: card.receiver.trim(),

      country: card.country,
      language: card.language,

      relationship: card.relationship,
      theme: card.theme,

      wishIndex:
        Number.isInteger(card.wishIndex) &&
        card.wishIndex >= 0 &&
        card.wishIndex <= 100
          ? card.wishIndex
          : 0,

      greeting: {
        title: greeting.title.trim(),
        surprise: greeting.surprise.trim(),
        open: greeting.open.trim(),
        from: greeting.from.trim(),
        message: greeting.message.trim(),
      },

      views: 0,
    });

    return NextResponse.json(
      {
        success: true,
        wishId: newWish.wishId,
        url: `${SITE_URL}/new-year/w/${newWish.wishId}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Unable to save New Year wish", error);

    return NextResponse.json(
      {
        success: false,
        error: "Unable to save your greeting. Please try again.",
      },
      { status: 500 }
    );
  }
}