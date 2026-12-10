import { NextResponse } from "next/server";
import { randomInt } from "node:crypto";
import { connectDB } from "@/lib/mongodb";
import Ad from "@/models/Ad";
import { createTrackingToken } from "@/lib/adTracking";

const placements = [
  "HOME_TOP",
  "HOME_MIDDLE",
  "HOME_BOTTOM",
  "HOME_SIDEBAR",
  "ARTICLE_TOP",
  "ARTICLE_MIDDLE",
  "ARTICLE_BOTTOM",
  "ARTICLE_SIDEBAR",
];

const headers = {
  "Cache-Control": "private, no-store",
  "Access-Control-Allow-Origin":
    "https://admin.getknowify.com",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization",
};

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers,
  });
}

export async function GET(request) {
  try {
    const placement = new URL(
      request.url
    ).searchParams.get("placement");

    if (!placements.includes(placement)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid placement",
        },
        { status: 400, headers }
      );
    }

    await connectDB();

    const now = new Date();

    const country = (
  request.headers.get("x-vercel-ip-country") ||
  ""
).toUpperCase();

    const countryRules = [
      { countries: "ALL" },
      { countries: { $exists: false } },
      { countries: { $size: 0 } },
    ];

    if (/^[A-Z]{2}$/.test(country)) {
      countryRules.push({ countries: country });
    }

    const ads = await Ad.find({
      placement,
      status: "active",
      startDate: { $lte: now },
      endDate: { $gte: now },
      $or: countryRules,
    })
      .select(
        "_id title advertiser image targetUrl placement priority"
      )
      .lean();

    if (!ads.length) {
      return NextResponse.json(
        { success: true, ad: null },
        { headers }
      );
    }

    const maxPriority = Math.max(
      ...ads.map((ad) => ad.priority ?? 1)
    );

    const eligibleAds = ads.filter(
      (ad) => (ad.priority ?? 1) === maxPriority
    );

    const ad =
      eligibleAds[randomInt(eligibleAds.length)];

    return NextResponse.json(
      {
        success: true,
        ad: {
          ...ad,
          trackingToken: createTrackingToken(
            String(ad._id)
          ),
        },
      },
      { headers }
    );
  } catch (error) {
    console.error("ACTIVE AD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch advertisement",
      },
      { status: 500, headers }
    );
  }
}