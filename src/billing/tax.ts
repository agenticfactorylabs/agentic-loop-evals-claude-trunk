import { formatTotal } from "../shared/format";

export function taxOn(total: number): number {
  return total * 0.2;
}

export const example = () => formatTotal(1);
