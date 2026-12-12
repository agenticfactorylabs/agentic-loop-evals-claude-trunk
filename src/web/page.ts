import { formatTotal } from "../shared/format";

export function renderPage(order: { id: string; total: number }): string {
  return `<p>${formatTotal(order.total)}</p>`;
}
