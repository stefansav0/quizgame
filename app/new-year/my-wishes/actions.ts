"use server";

import { revalidatePath } from "next/cache";

import { connectDB } from "@/lib/mongodb";
import { getWishOwner } from "@/lib/wishOwner";

import NewYearWish from "@/models/NewYearWish";

export async function deleteWish(wishId: string) {
  try {
    if (
      typeof wishId !== "string" ||
      !/^[a-zA-Z0-9_-]{16}$/.test(wishId)
    ) {
      return {
        success: false,
        message: "Invalid wish.",
      };
    }

    const ownerHash = await getWishOwner();

    if (!ownerHash) {
      return {
        success: false,
        message: "Unable to verify ownership.",
      };
    }

    await connectDB();

    const result = await NewYearWish.deleteOne({
      wishId,
      ownerHash,
    });

    if (result.deletedCount !== 1) {
      return {
        success: false,
        message: "Wish unavailable or already deleted.",
      };
    }

    revalidatePath("/new-year/my-wishes");

    revalidatePath(`/new-year/w/${wishId}`);

    return {
      success: true,
      message: "Wish deleted successfully.",
    };
  } catch (error) {
    console.error("Delete wish error:", error);

    return {
      success: false,
      message: "Unable to delete wish. Please try again.",
    };
  }
}