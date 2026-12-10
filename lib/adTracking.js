import {
  createHmac,
  randomUUID,
  timingSafeEqual,
} from "node:crypto";

import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Ad from "@/models/Ad";
import AdEvent from "@/models/AdEvent";

function sign(payload) {
  const secret = process.env.AD_TRACKING_SECRET;

  if (!secret) {
    throw new Error("Missing AD_TRACKING_SECRET");
  }

  return createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");
}

export function createTrackingToken(id) {
  const payload = Buffer.from(
    JSON.stringify({
      id,
      nonce: randomUUID(),
      exp: Date.now() + 2 * 60 * 60 * 1000,
    })
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

function verifyToken(token, id) {
  try {
    if (!token || token.length > 1024) return null;

    const parts = token.split(".");

    if (parts.length !== 2) return null;

    const [payload, signature] = parts;

    const expected = Buffer.from(sign(payload));
    const received = Buffer.from(signature);

    if (expected.length !== received.length) {
      return null;
    }

    if (!timingSafeEqual(expected, received)) {
      return null;
    }

    const data = JSON.parse(
      Buffer.from(payload, "base64url").toString()
    );

    if (data.id !== id || data.exp <= Date.now()) {
      return null;
    }

    return data;
  } catch {
    return null;
  }
}

export async function trackAdEvent(
  request,
  params,
  type
) {
  try {
    const { id } = await params;

    if (!/^[a-f0-9]{24}$/i.test(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid ad ID" },
        { status: 400 }
      );
    }

    const token = verifyToken(
      request.headers.get("x-ad-token"),
      id
    );

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Invalid tracking token" },
        { status: 403 }
      );
    }

    await connectDB();
    await AdEvent.init();

    const field =
      type === "click" ? "clicks" : "impressions";

    const eventId = `${token.nonce}:${type}`;

    await Ad.db.transaction(async (session) => {
      await AdEvent.create(
        [
          {
            _id: eventId,
            expiresAt: new Date(token.exp),
          },
        ],
        { session }
      );

      const now = new Date();

      const result = await Ad.updateOne(
        {
          _id: id,
          status: "active",
          startDate: { $lte: now },
          endDate: { $gte: now },
        },
        {
          $inc: { [field]: 1 },
        },
        { session }
      );

      if (!result.matchedCount) {
        throw new Error("AD_NOT_ACTIVE");
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({
        success: true,
        duplicate: true,
      });
    }

    if (error.message === "AD_NOT_ACTIVE") {
      return NextResponse.json(
        { success: false, message: "Advertisement not active" },
        { status: 404 }
      );
    }

    console.error("AD TRACKING ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Tracking failed" },
      { status: 500 }
    );
  }
}