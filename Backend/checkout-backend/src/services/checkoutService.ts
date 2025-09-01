import Product from "../models/product";
import CartItem from "../models/cartItem";

type BreakdownItem = { itemId: number; name: string; price: number };

class CheckoutService {
  async addToCart(cartId: number, productId: number) {
    // insert a new row (scan)
    const row = await CartItem.create({ cartId, productId });
    return row;
  }

  async getCartTotals(cartId: number) {
    // get cart items with product
    const items = await CartItem.findAll({
      where: { cartId },
      include: [{ model: Product, attributes: ["id", "name", "price"] }]
    }) as any[];

    const breakdown: BreakdownItem[] = [];
    const counts: Record<string, number> = {};
    let subtotal = 0;

    items.forEach((ci) => {
      const p = ci.Product;
      const name = p.name as string;
      const price = p.price as number;
      breakdown.push({ itemId: ci.id, name, price });
      subtotal += price;
      counts[name] = (counts[name] ?? 0) + 1;
    });

    let discount = 0;
    const perItemDiscounts: { itemName: string; discount: number; note: string }[] = [];

    // Promotion A: 3 for 85 (3*30=90 -> discount 5 per set)
    const setsA = Math.floor((counts["A"] ?? 0) / 3);
    if (setsA > 0) {
      const d = setsA * (30 * 3 - 85);
      discount += d;
      perItemDiscounts.push({ itemName: "A", discount: d, note: `${setsA} set(s) of 3 -> price 85 per set` });
    }

    // Promotion B: 2 for 35 (2*20=40 -> discount 5 per set)
    const setsB = Math.floor((counts["B"] ?? 0) / 2);
    if (setsB > 0) {
      const d = setsB * (20 * 2 - 35);
      discount += d;
      perItemDiscounts.push({ itemName: "B", discount: d, note: `${setsB} set(s) of 2 -> price 35 per set` });
    }

    // Basket-level discount after previous discounts
    if (subtotal - discount > 150) {
      discount += 20;
      perItemDiscounts.push({ itemName: "BASKET", discount: 20, note: "Basket > 150 => -20" });
    }

    const total = subtotal - discount;

    return {
      items: breakdown,
      counts,
      subtotal,
      discount,
      total,
      perItemDiscounts
    };
  }
}

export default new CheckoutService();
