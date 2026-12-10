import { timingSafeEqual } from "node:crypto";

export async function isAdsAdmin(request) {
  const secret = process.env.ADS_ADMIN_SECRET;

  if (!secret) return false;

  const authorization =
    request.headers.get("authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return false;
  }

  const token = authorization.slice(7);

  const received = Buffer.from(token);
  const expected = Buffer.from(secret);

  if (received.length !== expected.length) {
    return false;
  }

  return timingSafeEqual(received, expected);
}