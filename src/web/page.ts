import { taxOn } from "../billing/tax.ts";
import { formatTotal } from "../shared/format.ts";

export function renderPage(order: { id: string; total: number }): string {
  return `<p>${formatTotal(order.total + taxOn(order.total))}</p>`;
}
