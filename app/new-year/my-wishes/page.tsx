import type { Metadata } from "next";

import { connectDB } from "@/lib/mongodb";
import { getWishOwner } from "@/lib/wishOwner";

import NewYearWish from "@/models/NewYearWish";

import MyWishesClient from "./MyWishesClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "My New Year Wishes 2027",

  description:
    "Manage, preview and share your personalized New Year wishes.",

  robots: {
    index: false,
    follow: false,
  },
};

const PAGE_SIZE = 10;

type PageProps = {
  searchParams: Promise<{
    created?: string;
    page?: string;
  }>;
};

export default async function MyWishesPage({
  searchParams,
}: PageProps) {
  const params = await searchParams;

  const ownerHash = await getWishOwner();

  const createdId =
    typeof params.created === "string" &&
    /^[a-zA-Z0-9_-]{16}$/.test(params.created)
      ? params.created
      : null;

  if (!ownerHash) {
    return (
      <MyWishesClient
        wishes={[]}
        total={0}
        totalViews={0}
        createdWish={null}
        page={1}
        totalPages={1}
        creationRequested={Boolean(createdId)}
      />
    );
  }

  await connectDB();

  const requestedPage = Number(params.page || 1);

  const [total, viewStats, latestWish] =
    await Promise.all([
      NewYearWish.countDocuments({
        ownerHash,
      }),

      NewYearWish.aggregate([
        {
          $match: {
            ownerHash,
          },
        },
        {
          $group: {
            _id: null,
            totalViews: {
              $sum: {
                $ifNull: ["$views", 0],
              },
            },
          },
        },
      ]),

      createdId
        ? NewYearWish.findOne({
            wishId: createdId,
            ownerHash,
          })
            .select("wishId sender receiver -_id")
            .lean()
        : Promise.resolve(null),
    ]);

  const totalPages = Math.max(
    1,
    Math.ceil(total / PAGE_SIZE)
  );

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0
      ? Math.min(requestedPage, totalPages)
      : 1;

  const wishes = await NewYearWish.find({
    ownerHash,
  })
    .select(
      "wishId sender receiver language relationship theme views createdAt -_id"
    )
    .sort({
      createdAt: -1,
      _id: -1,
    })
    .skip((page - 1) * PAGE_SIZE)
    .limit(PAGE_SIZE)
    .lean();

  const formattedWishes = wishes.map((wish) => ({
    wishId: wish.wishId,
    sender: wish.sender,
    receiver: wish.receiver,
    language: wish.language,
    relationship: wish.relationship,
    theme: wish.theme,
    views: wish.views || 0,

    createdAt: wish.createdAt
      ? new Date(wish.createdAt).toISOString()
      : "",
  }));

  return (
    <MyWishesClient
      wishes={formattedWishes}
      total={total}
      totalViews={viewStats[0]?.totalViews || 0}
      page={page}
      totalPages={totalPages}
      creationRequested={Boolean(createdId)}
      createdWish={
        latestWish
          ? {
              wishId: latestWish.wishId,
              sender: latestWish.sender,
              receiver: latestWish.receiver,
            }
          : null
      }
    />
  );
}