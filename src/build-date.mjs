// Build-time metadata for the footer: the date `pnpm run build` ran, read from UTC fields so it
// doesn't shift with the build machine's timezone.
const PLACEHOLDER = "Built --/--/----";

export function formatBuildDate(date) {
  const day = String(date.getUTCDate()).padStart(2, "0");
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const year = date.getUTCFullYear();
  return `${day}/${month}/${year}`;
}

export function withBuildDate(html, date) {
  return html.replace(PLACEHOLDER, `Built ${formatBuildDate(date)}`);
}
