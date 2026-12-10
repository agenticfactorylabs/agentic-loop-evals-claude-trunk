import { parse } from "./duration.mjs";

export async function fetchSoak(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    const body = await response.json();
    return parse(body?.soak);
  } catch {
    return null;
  }
}
