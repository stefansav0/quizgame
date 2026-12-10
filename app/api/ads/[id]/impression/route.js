import { trackAdEvent } from "@/lib/adTracking";

export async function POST(request, { params }) {
  return trackAdEvent(
    request,
    params,
    "impression"
  );
}