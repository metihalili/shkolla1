// Product structure
export type Product = {
  id: string;
  name: string;
  price: number;
};

// Item inside cart with quantity
export type CartItem = {
  product: Product;
  qty: number;
};

// Keys used in localStorage
export const CART_KEY = "cart_v1";
export const TOTAL_KEY = "cart_total_v1";

// Load cart from localStorage
export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed as CartItem[];
  } catch {
    return [];
  }
}

// Save cart to localStorage
export function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
}

// Calculate total cart price
export function calcTotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.qty * i.product.price, 0);
}

// Save total price
export function saveTotal(total: number) {
  localStorage.setItem(TOTAL_KEY, total.toFixed(2));
}

// Load saved total
export function loadTotal(): number {
  const raw = localStorage.getItem(TOTAL_KEY);
  const n = raw ? Number(raw) : 0;
  return n;
}

// Add product or increase quantity
export function addToCart(items: CartItem[], product: Product): CartItem[] {
  const found = items.find((i) => i.product.id === product.id);

  if (found) {
    return items.map((i) =>
      i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i
    );
  }

  return [{ product, qty: 1 }, ...items];
}

// Increase quantity
export function incQty(items: CartItem[], productId: string): CartItem[] {
  return items.map((i) =>
    i.product.id === productId ? { ...i, qty: i.qty + 1 } : i
  );
}

// Decrease quantity, remove if 0
export function decQty(items: CartItem[], productId: string): CartItem[] {
  return items
    .map((i) =>
      i.product.id === productId ? { ...i, qty: i.qty - 1 } : i
    )
    .filter((i) => i.qty > 0);
}

// Remove product completely
export function removeItem(items: CartItem[], productId: string): CartItem[] {
  return items.filter((i) => i.product.id !== productId);
}

// Empty cart
export function clearCart(): CartItem[] {
  return [];
}