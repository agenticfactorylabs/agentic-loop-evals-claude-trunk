import { taxOn } from "../billing/tax.ts";
import { formatTotal } from "../shared/format.ts";

export interface Order {
  id: string;
  total: number;
}

export function describeOrder(order: Order): string {
  return `${order.id}: ${formatTotal(order.total + taxOn(order.total))}`;
}
