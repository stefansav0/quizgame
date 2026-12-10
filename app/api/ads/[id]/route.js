import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Ad from "@/models/Ad";
import { isAdsAdmin } from "@/lib/adAdmin";

const corsHeaders = {
  "Access-Control-Allow-Origin":
    "https://admin.getknowify.com",
  "Access-Control-Allow-Methods":
    "PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers":
    "Content-Type, Authorization",
};

const allowedFields = [
  "title",
  "advertiser",
  "image",
  "targetUrl",
  "placement",
  "startDate",
  "endDate",
  "status",
  "adType",
  "countries",
  "priority",
];

function json(data, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: corsHeaders,
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: corsHeaders,
  });
}

// UPDATE ADVERTISEMENT
export async function PUT(request, { params }) {
  try {
    if (!(await isAdsAdmin(request))) {
      return json(
        { success: false, message: "Unauthorized" },
        401
      );
    }

    const { id } = await params;

    if (!/^[a-f0-9]{24}$/i.test(id)) {
      return json(
        { success: false, message: "Invalid ID" },
        400
      );
    }

    const body = await request.json();

    if (!body || typeof body !== "object" ||
        Array.isArray(body)) {
      return json(
        { success: false, message: "Invalid request" },
        400
      );
    }

    await connectDB();

    const ad = await Ad.findById(id);

    if (!ad) {
      return json(
        {
          success: false,
          message: "Advertisement not found",
        },
        404
      );
    }

    for (const field of allowedFields) {
      if (Object.hasOwn(body, field)) {
        ad.set(field, body[field]);
      }
    }

    if (ad.endDate < ad.startDate) {
      return json(
        {
          success: false,
          message: "Invalid campaign dates",
        },
        400
      );
    }

    await ad.save();

    return json({
      success: true,
      message: "Advertisement updated successfully",
      ad,
    });
  } catch (error) {
  console.error("UPDATE AD ERROR:", {
    name: error.name,
    message: error.message,
    code: error.code,
    stack: error.stack,
  });

  const isValidationError = [
    "ValidationError",
    "CastError",
    "SyntaxError",
  ].includes(error.name);

  return json(
    {
      success: false,
      message:
        process.env.NODE_ENV === "development"
          ? error.message
          : "Failed to update advertisement",
    },
    isValidationError ? 400 : 500
  );
}
}

// DELETE ADVERTISEMENT
export async function DELETE(request, { params }) {
  try {
    if (!(await isAdsAdmin(request))) {
      return json(
        { success: false, message: "Unauthorized" },
        401
      );
    }

    const { id } = await params;

    if (!/^[a-f0-9]{24}$/i.test(id)) {
      return json(
        { success: false, message: "Invalid ID" },
        400
      );
    }

    await connectDB();

    const ad = await Ad.findByIdAndDelete(id);

    if (!ad) {
      return json(
        {
          success: false,
          message: "Advertisement not found",
        },
        404
      );
    }

    return json({
      success: true,
      message: "Advertisement deleted successfully",
    });
  } catch (error) {
    console.error("DELETE AD ERROR:", error);

    return json(
      {
        success: false,
        message: "Failed to delete advertisement",
      },
      500
    );
  }
}