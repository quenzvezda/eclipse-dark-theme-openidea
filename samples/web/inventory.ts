// Keeps stock levels for a warehouse.
export interface Item {
  readonly label: string;
  price: number;
}

export type Status = "open" | "closed";

export enum Level {
  Low,
  High,
}

function sealed(constructor: Function): void {
  Object.seal(constructor);
}

/** An inventory of items of one kind. */
@sealed
export abstract class Inventory<T extends Item> {
  static readonly MAX_ITEMS = 1_000;
  private static created = 0;
  protected items: T[] = [];

  constructor(public name: string) {
    Inventory.created++;
  }

  add(item: T, quantity: number = 1): boolean {
    const total = this.items.length + quantity;
    if (total > Inventory.MAX_ITEMS) {
      return false;
    }
    this.items.push(item);
    return true;
  }

  abstract value(): number;

  static createdCount(): number {
    return Inventory.created;
  }

  status(): Status {
    return this.items.length > 0 ? "open" : "closed";
  }
}

export const levels: Record<Level, string> = { [Level.Low]: "low", [Level.High]: `high: ${Level.High}` };
