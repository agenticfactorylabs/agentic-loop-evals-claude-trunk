import { formatTotal } from "../shared/format";
import { renderPage } from "../web/page";

export interface Order {
  id: string;
  total: number;
}

export function describeOrder(order: Order): string {
  return `${order.id}: ${formatTotal(order.total)} ${renderPage(order).length}`;
}
