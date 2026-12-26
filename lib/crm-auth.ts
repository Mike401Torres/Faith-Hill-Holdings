import { timingSafeEqual } from "node:crypto";

export const CRM_USERNAME = "faithhill";

export function hasCrmAccess(
  authorization: string | null,
  password: string | undefined,
) {
  if (!password || !authorization || !/^Basic /i.test(authorization))
    return false;
  const token = authorization.slice(6);
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(token)) return false;
  const supplied = Buffer.from(token, "base64");
  const expected = Buffer.from(`${CRM_USERNAME}:${password}`, "utf8");
  return (
    supplied.length === expected.length && timingSafeEqual(supplied, expected)
  );
}
