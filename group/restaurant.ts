interface MenuItem {
  name: string;
  price(): number;
}

class Dish implements MenuItem {
  name: string;
  private basePrice: number;

  constructor(name: string, basePrice: number) {
    this.name = name;
    this.basePrice = basePrice;
  }

  price(): number {
    return this.basePrice;
  }
}

class Drink implements MenuItem {
  name: string;
  private basePrice: number;
  private size: "small" | "large";

  constructor(name: string, basePrice: number, size: "small" | "large") {
    this.name = name;
    this.basePrice = basePrice;
    this.size = size;
  }

  price(): number {
    if (this.size === "large") {
      return this.basePrice * 1.5;
    }
    return this.basePrice;
  }
}

interface Discount {
  calculateDiscount(subtotal: number): number;
}

class PercentageDiscount implements Discount {
  private percentage: number;

  constructor(percentage: number) {
    this.percentage = percentage;
  }

  calculateDiscount(subtotal: number): number {
    return subtotal * (this.percentage / 100);
  }
}

class FixedDiscount implements Discount {
  private amount: number;

  constructor(amount: number) {
    this.amount = amount;
  }

  calculateDiscount(subtotal: number): number {
    return this.amount;
  }
}

interface OrderLine {
  item: MenuItem;
  quantity: number;
}

class Order {
  private lines: OrderLine[] = [];
  private state: "Open" | "Paid" | "Delivered" = "Open";
  private discount: Discount | null = null;
  private table: string;

  constructor(table: string) {
    this.table = table;
  }

  add(item: MenuItem, quantity: number): boolean {
    if (this.state !== "Open") {
      return false;
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return false;
    }

    this.lines.push({ item, quantity });
    return true;
  }

  applyDiscount(discount: Discount): boolean {
    if (this.state !== "Open" || this.discount !== null) {
      return false;
    }
    this.discount = discount;
    return true;
  }

  total(): number {
    let subtotal = 0;
    for (const line of this.lines) {
      subtotal += line.item.price() * line.quantity;
    }

    if (this.discount !== null) {
      const reduction = this.discount.calculateDiscount(subtotal);
      subtotal -= reduction;
    }

    return Math.max(0, subtotal);
  }

  pay(): boolean {
    if (this.state !== "Open") {
      return false;
    }
    this.state = "Paid";
    return true;
  }

  deliver(): boolean {
    if (this.state !== "Paid") {
      return false;
    }
    this.state = "Delivered";
    return true;
  }
}

// ---------- Usage: do not change ----------
const order = new Order("Table 4");
order.add(new Dish("Thieboudienne", 3500), 2);              // 7000
order.add(new Drink("Bissap", 500, "large"), 3);            // 3 × 750 = 2250
order.applyDiscount(new PercentageDiscount(10));            // −925

console.log(order.total());                                 // 8325
console.log(order.deliver());                               // false — not paid yet
console.log(order.pay());                                   // true
console.log(order.add(new Drink("Water", 300, "small"), 1)); // false — already paid
console.log(order.deliver());                               // true