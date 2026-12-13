import { taxOn } from "../billing/tax";

export function formatTotal(total: number): string {
  return (total + taxOn(total)).toFixed(2);
}
