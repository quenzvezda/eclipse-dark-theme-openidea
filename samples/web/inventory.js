// Keeps stock levels for a warehouse.
import { format } from "./format.js";

const MAX_ITEMS = 1000;
let created = 0;

/**
 * An inventory of items.
 * @param {string} name the inventory name
 */
export class Inventory {
  static #count = 0;
  items = [];

  constructor(name) {
    this.name = name;
    Inventory.#count++;
    created += 1;
  }

  add(item, quantity = 1) {
    const total = this.items.length + quantity;
    if (total > MAX_ITEMS || item == null) {
      return false;
    }
    this.items.push({ ...item, quantity });
    console.log(`added ${format(item.label)}\n`, /^[a-z]+$/i.test(item.label));
    return true;
  }

  static count() {
    return Inventory.#count;
  }
}

export function summary(inventory) {
  return [inventory.name, inventory.items.length, Inventory.count(), created, true, null];
}
