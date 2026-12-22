import { NextRequest, NextResponse } from "next/server";

import { randomBytes } from "node:crypto";

import { connectDB } from "@/lib/mongodb";

import NewYearWish from "@/models/NewYearWish";

import { getOrCreateWishOwner } from "@/lib/wishOwner";

import {
  relationships,
  themes,
} from "@/components/new-year/wishes";

import {
  languages,
} from "@/components/new-year/languages";

// ============================================
// CONFIGURATION
// ============================================

export const runtime = "nodejs";

const SITE_URL = "https://www.getknowify.com";

const MAX_REQUEST_SIZE = 20000;

// ============================================
// TEXT VALIDATION
// ============================================

function validText(
  value: unknown,
  maxLength: number
): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= maxLength
  );
}

// ============================================
// ERROR RESPONSE
// ============================================

function errorResponse(
  message: string,
  status: number
) {
  return NextResponse.json(
    {
      success: false,
      error: message,
    },
    {
      status,
      headers: {
        "Cache-Control": "private, no-store",
      },
    }
  );
}

// ============================================
// CREATE NEW YEAR WISH
// ============================================

export async function POST(request: NextRequest) {
  try {
    // ========================================
    // VALIDATE REQUEST SIZE
    // ========================================

    const contentLength = Number(
      request.headers.get("content-length") || 0
    );

    if (contentLength > MAX_REQUEST_SIZE) {
      return errorResponse(
        "Request is too large.",
        413
      );
    }

    // ========================================
    // READ REQUEST BODY
    // ========================================

    const rawBody = await request.text();

    if (
      Buffer.byteLength(rawBody, "utf8") >
      MAX_REQUEST_SIZE
    ) {
      return errorResponse(
        "Request is too large.",
        413
      );
    }

    let body;

    try {
      body = JSON.parse(rawBody);
    } catch {
      return errorResponse(
        "Invalid request body.",
        400
      );
    }

    const card = body?.card;

    const greeting = body?.greeting;

    if (!card || !greeting) {
      return errorResponse(
        "Card information is missing.",
        400
      );
    }

    // ========================================
    // VALIDATE SENDER AND RECEIVER
    // ========================================

    if (!validText(card.sender, 35)) {
      return errorResponse(
        "Please enter a valid sender name.",
        400
      );
    }

    if (!validText(card.receiver, 35)) {
      return errorResponse(
        "Please enter a valid recipient name.",
        400
      );
    }

    // ========================================
    // VALIDATE GREETING
    // ========================================

    if (
      !validText(greeting.title, 180) ||
      !validText(greeting.surprise, 180) ||
      !validText(greeting.open, 180) ||
      !validText(greeting.from, 180) ||
      !validText(greeting.message, 500)
    ) {
      return errorResponse(
        "Invalid greeting information.",
        400
      );
    }

    // ========================================
    // VALIDATE GENDER
    // ========================================

    if (!["male", "female"].includes(card.gender)) {
      return errorResponse(
        "Invalid gender.",
        400
      );
    }

    // ========================================
    // VALIDATE COUNTRY
    // ========================================

    if (
      typeof card.country !== "string" ||
      !/^[A-Z]{2}$/.test(card.country)
    ) {
      return errorResponse(
        "Invalid country.",
        400
      );
    }

    // ========================================
    // VALIDATE LANGUAGE
    // ========================================

    const validLanguage = languages.some(
      (item) => item.code === card.language
    );

    if (!validLanguage) {
      return errorResponse(
        "Invalid language.",
        400
      );
    }

    // ========================================
    // VALIDATE RELATIONSHIP
    // ========================================

    const validRelationship = relationships.some(
      (item) => item.id === card.relationship
    );

    if (!validRelationship) {
      return errorResponse(
        "Invalid relationship.",
        400
      );
    }

    // ========================================
    // VALIDATE THEME
    // ========================================

    if (
      typeof card.theme !== "string" ||
      !Object.prototype.hasOwnProperty.call(
        themes,
        card.theme
      )
    ) {
      return errorResponse(
        "Invalid theme.",
        400
      );
    }

    // ========================================
    // VALIDATE WISH INDEX
    // ========================================

    const wishIndex =
      Number.isInteger(card.wishIndex) &&
      card.wishIndex >= 0 &&
      card.wishIndex <= 100
        ? card.wishIndex
        : 0;

    // ========================================
    // CONNECT TO MONGODB
    // ========================================

    await connectDB();

    // ========================================
    // VERIFY OWNERSHIP SCHEMA
    // ========================================

    const ownerField =
      NewYearWish.schema.path("ownerHash");

    if (!ownerField) {
      console.error(
        "NewYearWish schema is missing ownerHash."
      );

      return errorResponse(
        "Wish ownership configuration is unavailable.",
        500
      );
    }

    // ========================================
    // CREATE OR IDENTIFY BROWSER OWNER
    // ========================================

    const ownerHash =
      await getOrCreateWishOwner();

    if (
      !ownerHash ||
      typeof ownerHash !== "string" ||
      !/^[a-f0-9]{64}$/.test(ownerHash)
    ) {
      console.error(
        "Unable to generate valid wish ownership."
      );

      return errorResponse(
        "Unable to initialize your wishes dashboard.",
        500
      );
    }

    // ========================================
    // GENERATE UNIQUE WISH ID
    // ========================================

    const wishId = randomBytes(12).toString(
      "base64url"
    );

    // ========================================
    // SAVE WISH TO MONGODB
    // ========================================

    const newWish = await NewYearWish.create({
      wishId,

      ownerHash,

      gender: card.gender,

      sender: card.sender.trim(),

      receiver: card.receiver.trim(),

      country: card.country,

      language: card.language,

      relationship: card.relationship,

      theme: card.theme,

      wishIndex,

      greeting: {
        title: greeting.title.trim(),

        surprise: greeting.surprise.trim(),

        open: greeting.open.trim(),

        from: greeting.from.trim(),

        message: greeting.message.trim(),
      },

      views: 0,
    });

    // ========================================
    // GENERATE LINKS
    // ========================================

    const shareUrl =
      `${SITE_URL}/new-year/w/${newWish.wishId}`;

    const dashboardUrl =
      `/new-year/my-wishes?created=${newWish.wishId}`;

    // ========================================
    // DEVELOPMENT DEBUGGING
    // ========================================

    if (process.env.NODE_ENV === "development") {
      try {
        const savedWish =
          await NewYearWish.collection.findOne(
            {
              wishId: newWish.wishId,
            },
            {
              projection: {
                _id: 0,
                ownerHash: 1,
              },
            }
          );

        const myWishes =
          await NewYearWish.countDocuments({
            ownerHash,
          });

        const totalWishes =
          await NewYearWish.countDocuments({});

        console.log(
          "========== NEW YEAR WISH CREATED =========="
        );

        console.log(
          "Database:",
          NewYearWish.db.name
        );

        console.log(
          "Collection:",
          NewYearWish.collection.name
        );

        console.log(
          "Schema Owner Field:",
          Boolean(ownerField)
        );

        console.log(
          "Wish Saved:",
          Boolean(savedWish)
        );

        console.log(
          "Owner Hash Generated:",
          Boolean(ownerHash)
        );

        console.log(
          "Owner Hash Saved:",
          Boolean(savedWish?.ownerHash)
        );

        console.log(
          "Ownership Matches:",
          savedWish?.ownerHash === ownerHash
        );

        console.log(
          "My Total Wishes:",
          myWishes
        );

        console.log(
          "Total Database Wishes:",
          totalWishes
        );

        console.log(
          "==========================================="
        );
      } catch (debugError) {
        console.error(
          "Wish verification debug error:",
          debugError
        );
      }
    }

    // ========================================
    // SUCCESS RESPONSE
    // ========================================

    return NextResponse.json(
      {
        success: true,

        message:
          "Your New Year wish has been created successfully.",

        wishId: newWish.wishId,

        url: shareUrl,

        dashboardUrl,
      },
      {
        status: 201,

        headers: {
          "Cache-Control": "private, no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "Unable to save New Year wish:",
      error
    );

    return errorResponse(
      "Unable to save your greeting. Please try again.",
      500
    );
  }
}