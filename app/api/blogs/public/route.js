
import { connectDB } from "@/lib/mongodb";
import Blog from "@/models/Blog";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET() {
  try {
    await connectDB();

    const blogs = await Blog.find({
      status: "published",
    })
      .select(
        "title slug category metaDescription coverImage author createdAt"
      )
      .sort({ createdAt: -1 })
      .limit(12)
      .lean();

    return NextResponse.json(
      {
        success: true,
        count: blogs.length,
        blogs,
      },
      {
        status: 200,
        headers: {
          // Browser cache: 10 minutes
          "Cache-Control": "public, max-age=600",

          // Vercel CDN cache: 30 minutes
          "Vercel-CDN-Cache-Control":
            "public, s-maxage=1800, stale-while-revalidate=3600",
        },
      }
    );
  } catch (error) {
    console.error("Public Blogs Error:", error);

    return NextResponse.json(
      {
        success: false,
        blogs: [],
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
