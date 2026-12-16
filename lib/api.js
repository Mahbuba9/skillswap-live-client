import { authClient } from "./auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

// Sends a request to the Express server with the logged-in user's token
export async function authFetch(path, options = {}) {
  const { data } = await authClient.token();
  const token = data?.token;

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  let body = null;
  try {
    body = await res.json();
  } catch {}

  if (!res.ok) {
    throw new Error(body?.message || "Something went wrong. Please try again.");
  }

  return body;
}