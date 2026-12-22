import "server-only";

import { cookies } from "next/headers";

import {
  randomBytes,
  createHash,
} from "node:crypto";

// ============================================
// COOKIE CONFIGURATION
// ============================================

const IS_PRODUCTION =
  process.env.NODE_ENV === "production";

const COOKIE_NAME = IS_PRODUCTION
  ? "__Host-getknowify_wish_owner"
  : "getknowify_wish_owner";

// One year

const COOKIE_MAX_AGE =
  60 * 60 * 24 * 365;

// ============================================
// GENERATE OWNER HASH
// ============================================

function hashToken(token: string): string {
  return createHash("sha256")
    .update(token)
    .digest("hex");
}

// ============================================
// VALIDATE BROWSER TOKEN
// ============================================

function isValidToken(
  token: string | undefined
): token is string {
  return (
    typeof token === "string" &&
    /^[a-f0-9]{64}$/.test(token)
  );
}

// ============================================
// READ EXISTING OWNER
// ============================================

export async function getWishOwner(): Promise<
  string | null
> {
  const cookieStore = await cookies();

  const token =
    cookieStore.get(COOKIE_NAME)?.value;

  if (!isValidToken(token)) {
    if (!IS_PRODUCTION) {
      console.log(
        "🔴 Wish owner cookie missing or invalid"
      );
    }

    return null;
  }

  if (!IS_PRODUCTION) {
    console.log(
      "🟢 Existing wish owner cookie found"
    );
  }

  return hashToken(token);
}

// ============================================
// CREATE OR REUSE BROWSER OWNER
// ============================================

export async function getOrCreateWishOwner(): Promise<string> {
  const cookieStore = await cookies();

  const existingToken =
    cookieStore.get(COOKIE_NAME)?.value;

  const hasExistingOwner =
    isValidToken(existingToken);

  const token = hasExistingOwner
    ? existingToken
    : randomBytes(32).toString("hex");

  // Save or renew browser ownership

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,

    secure: IS_PRODUCTION,

    sameSite: "lax",

    path: "/",

    maxAge: COOKIE_MAX_AGE,
  });

  if (!IS_PRODUCTION) {
    console.log(
      hasExistingOwner
        ? "🟢 Existing wish owner reused"
        : "🟢 New wish owner created"
    );

    console.log(
      "Cookie Name:",
      COOKIE_NAME
    );

    console.log(
      "Owner Cookie Write Requested:",
      true
    );
  }

  return hashToken(token);
}