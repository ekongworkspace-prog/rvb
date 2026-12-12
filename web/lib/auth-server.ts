
import { headers } from "next/headers";

export async function getServerSession() {
  const requestHeaders = await headers();
  const cookie = requestHeaders.get("cookie");

  if (!cookie) {
    return null;
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL is not configured");
  }

  const response = await fetch(
    `${apiUrl}/api/auth/get-session`,
    {
      method: "GET",
      headers: {
        cookie,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Unable to verify authentication session");
  }

  return response.json();
}
