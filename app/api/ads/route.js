import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Ad from "@/models/Ad";
import { isAdsAdmin } from "@/lib/adAdmin";

const corsHeaders = {
  "Access-Control-Allow-Origin":
    "https://admin.getknowify.com",
  "Access-Control-Allow-Methods":
    "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization",
  "Cache-Control": "private, no-store",
};

const validPlacements = [
  "HOME_TOP",
  "HOME_MIDDLE",
  "HOME_BOTTOM",
  "HOME_SIDEBAR",
  "ARTICLE_TOP",
  "ARTICLE_MIDDLE",
  "ARTICLE_BOTTOM",
  "ARTICLE_SIDEBAR",
];

const validAdTypes = [
  "house",
  "direct",
  "affiliate",
];

const validStatuses = [
  "active",
  "inactive",
];

// ============================================================
// RESPONSE HELPER
// ============================================================

function json(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: corsHeaders,
  });
}

// ============================================================
// URL VALIDATION
// ============================================================

function isValidUrl(value) {
  if (typeof value !== "string") return false;

  try {
    const url = new URL(value);

    return ["http:", "https:"].includes(
      url.protocol
    );
  } catch {
    return false;
  }
}

// ============================================================
// DATE HELPER
// ============================================================

function parseCampaignDate(value, isEndDate = false) {
  if (typeof value !== "string") return null;

  const dateOnly = /^\d{4}-\d{2}-\d{2}$/.test(value);

  if (dateOnly) {
    const date = new Date(
      `${value}T00:00:00.000Z`
    );

    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      return null;
    }

    if (isEndDate) {
      date.setUTCHours(23, 59, 59, 999);
    }

    return date;
  }

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? null
    : date;
}

// ============================================================
// CORS PREFLIGHT
// ============================================================

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// ============================================================
// GET ALL ADVERTISEMENTS
// ============================================================

export async function GET(request) {
  try {
    if (!(await isAdsAdmin(request))) {
      return json(
        {
          success: false,
          message: "Unauthorized access",
        },
        401
      );
    }

    await connectDB();

    const ads = await Ad.find()
      .sort({ createdAt: -1 })
      .lean();

    return json({
      success: true,
      total: ads.length,
      ads,
    });
  } catch (error) {
    console.error("GET ADS ERROR:", error);

    return json(
      {
        success: false,
        message: "Failed to fetch advertisements",
      },
      500
    );
  }
}

// ============================================================
// CREATE ADVERTISEMENT
// ============================================================

export async function POST(request) {
  try {
    if (!(await isAdsAdmin(request))) {
      return json(
        {
          success: false,
          message: "Unauthorized access",
        },
        401
      );
    }

    const body = await request.json();

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return json(
        {
          success: false,
          message: "Invalid request body",
        },
        400
      );
    }

    const {
      title,
      advertiser,
      image,
      targetUrl,
      placement,
      startDate,
      endDate,
      status = "active",
      adType = "house",
      countries = ["ALL"],
      priority = 1,
    } = body;

    // ========================================================
    // REQUIRED FIELDS
    // ========================================================

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof advertiser !== "string" ||
      !advertiser.trim() ||
      !image ||
      !targetUrl ||
      !placement ||
      !startDate ||
      !endDate
    ) {
      return json(
        {
          success: false,
          message: "All required fields must be provided",
        },
        400
      );
    }

    // ========================================================
    // VALIDATE URLS
    // ========================================================

    if (!isValidUrl(image)) {
      return json(
        {
          success: false,
          message: "Invalid banner image URL",
        },
        400
      );
    }

    if (!isValidUrl(targetUrl)) {
      return json(
        {
          success: false,
          message: "Invalid destination URL",
        },
        400
      );
    }

    // ========================================================
    // VALIDATE PLACEMENT
    // ========================================================

    if (!validPlacements.includes(placement)) {
      return json(
        {
          success: false,
          message: "Invalid advertisement placement",
        },
        400
      );
    }

    // ========================================================
    // VALIDATE AD TYPE
    // ========================================================

    if (!validAdTypes.includes(adType)) {
      return json(
        {
          success: false,
          message: "Invalid advertisement type",
        },
        400
      );
    }

    // ========================================================
    // VALIDATE STATUS
    // ========================================================

    if (!validStatuses.includes(status)) {
      return json(
        {
          success: false,
          message: "Invalid advertisement status",
        },
        400
      );
    }

    // ========================================================
    // VALIDATE CAMPAIGN DATES
    // ========================================================

    const campaignStartDate =
      parseCampaignDate(startDate);

    const campaignEndDate =
      parseCampaignDate(endDate, true);

    if (!campaignStartDate || !campaignEndDate) {
      return json(
        {
          success: false,
          message: "Invalid campaign dates",
        },
        400
      );
    }

    if (campaignEndDate < campaignStartDate) {
      return json(
        {
          success: false,
          message: "End date cannot be before start date",
        },
        400
      );
    }

    // ========================================================
    // VALIDATE COUNTRIES
    // ========================================================

    if (
      !Array.isArray(countries) ||
      countries.length === 0 ||
      countries.some(
        (country) => typeof country !== "string"
      )
    ) {
      return json(
        {
          success: false,
          message: "Select at least one target country",
        },
        400
      );
    }

    let normalizedCountries = [
      ...new Set(
        countries.map((country) =>
          country.trim().toUpperCase()
        )
      ),
    ];

    const invalidCountry = normalizedCountries.some(
      (country) =>
        country !== "ALL" &&
        !/^[A-Z]{2}$/.test(country)
    );

    if (invalidCountry) {
      return json(
        {
          success: false,
          message: "Invalid country code",
        },
        400
      );
    }

    if (normalizedCountries.includes("ALL")) {
      normalizedCountries = ["ALL"];
    }

    // ========================================================
    // VALIDATE PRIORITY
    // ========================================================

    const campaignPriority = Number(priority);

    if (
      !["number", "string"].includes(typeof priority) ||
      !Number.isInteger(campaignPriority) ||
      campaignPriority < 1 ||
      campaignPriority > 100
    ) {
      return json(
        {
          success: false,
          message: "Priority must be between 1 and 100",
        },
        400
      );
    }

    // ========================================================
    // CONNECT DATABASE
    // ========================================================

    await connectDB();

    // ========================================================
    // CREATE ADVERTISEMENT
    // ========================================================

    const ad = await Ad.create({
      title: title.trim(),
      advertiser: advertiser.trim(),
      image: image.trim(),
      targetUrl: targetUrl.trim(),
      placement,
      startDate: campaignStartDate,
      endDate: campaignEndDate,
      status,
      adType,
      countries: normalizedCountries,
      priority: campaignPriority,
      impressions: 0,
      clicks: 0,
    });

    return json(
      {
        success: true,
        message: "Advertisement created successfully",
        ad,
      },
      201
    );
  } catch (error) {
    console.error("CREATE AD ERROR:", error);

    if (
      ["ValidationError", "CastError", "SyntaxError"]
        .includes(error.name)
    ) {
      return json(
        {
          success: false,
          message: "Invalid advertisement data",
        },
        400
      );
    }

    return json(
      {
        success: false,
        message: "Failed to create advertisement",
      },
      500
    );
  }
}