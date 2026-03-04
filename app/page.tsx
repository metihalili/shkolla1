"use client";

import { useEffect, useMemo, useState } from "react";
import {
  type Product,
  type CartItem,
  loadCart,
  saveCart,
  addToCart,
  incQty,
  decQty,
  removeItem,
  clearCart,
  calcTotal,
  saveTotal,
  loadTotal,
} from "@/lib/cart";

// Static products list
const PRODUCTS: Product[] = [
  { id: "p1", name: "Coffee", price: 2.5 },
  { id: "p2", name: "Tea", price: 2.0 },
  { id: "p3", name: "Croissant", price: 1.8 },
  { id: "p4", name: "Sandwich", price: 4.2 },
  { id: "p5", name: "Cake", price: 3.6 },
];

export default function Page() {
  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [savedTotal, setSavedTotal] = useState<number>(0);

  // Load cart from localStorage on start
  useEffect(() => {
    setCart(loadCart());
    setSavedTotal(loadTotal());
  }, []);

  // Save cart and total whenever cart changes
  useEffect(() => {
    saveCart(cart);
    const totalNow = calcTotal(cart);
    saveTotal(totalNow);
    setSavedTotal(totalNow);
  }, [cart]);

  // Count total items in cart
  const cartCount = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart]
  );

  // Calculate live total
  const total = useMemo(() => calcTotal(cart), [cart]);

  return (
    <main style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={{ margin: 0 }}>Online Shop</h1>
          <div style={styles.badge}>Cart: {cartCount} items</div>
        </header>

        <div style={styles.grid}>
          {/* PRODUCTS */}
          <section style={styles.card}>
            <h2 style={styles.h2}>Products</h2>

            <div style={styles.list}>
              {PRODUCTS.map((p) => (
                <div key={p.id} style={styles.row}>
                  <div>
                    <div style={styles.name}>{p.name}</div>
                    <div style={styles.price}>€{p.price.toFixed(2)}</div>
                  </div>

                  {/* Add product */}
                  <button
                    style={styles.btn}
                    onClick={() => setCart((prev) => addToCart(prev, p))}
                  >
                    Add to cart
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* CART */}
          <section style={styles.card}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <h2 style={styles.h2}>Cart</h2>

              {/* Clear cart */}
              <button
                style={styles.btnDanger}
                onClick={() => setCart(clearCart())}
                disabled={cart.length === 0}
              >
                Clear
              </button>
            </div>

            {cart.length === 0 ? (
              <div style={styles.empty}>Cart is empty.</div>
            ) : (
              <div style={styles.list}>
                {cart.map((i) => (
                  <div key={i.product.id} style={styles.row}>
                    <div>
                      <div style={styles.name}>{i.product.name}</div>
                      <div style={styles.price}>
                        €{i.product.price.toFixed(2)} × {i.qty} =
                        €{(i.product.price * i.qty).toFixed(2)}
                      </div>
                    </div>

                    {/* Quantity controls */}
                    <div style={styles.actions}>
                      <button
                        style={styles.smallBtn}
                        onClick={() =>
                          setCart((prev) => decQty(prev, i.product.id))
                        }
                      >
                        −
                      </button>

                      <div style={styles.qty}>{i.qty}</div>

                      <button
                        style={styles.smallBtn}
                        onClick={() =>
                          setCart((prev) => incQty(prev, i.product.id))
                        }
                      >
                        +
                      </button>

                      {/* Remove item */}
                      <button
                        style={styles.smallBtnDanger}
                        onClick={() =>
                          setCart((prev) => removeItem(prev, i.product.id))
                        }
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Total price */}
            <div style={styles.totalBox}>
              <b>Total:</b> €{total.toFixed(2)}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

/* Styles */
const styles: Record<string, React.CSSProperties> = {
  page: {
    minHeight: "100vh",
    background: "#f5f5f7",
    fontFamily: "system-ui, Arial",
    padding: 20,
  },
  container: { maxWidth: 980, margin: "0 auto" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  badge: {
    padding: "8px 12px",
    borderRadius: 999,
    border: "1px solid #ddd",
    background: "white",
    fontWeight: 700,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 14,
  },
  card: {
    background: "white",
    borderRadius: 16,
    border: "1px solid #eee",
    boxShadow: "0 10px 30px rgba(0,0,0,0.07)",
    padding: 14,
  },
  h2: { margin: 0, marginBottom: 10 },
  list: { display: "grid", gap: 10 },
  row: {
    border: "1px solid #eee",
    borderRadius: 14,
    padding: 12,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  name: { fontWeight: 800 },
  price: { color: "#444", marginTop: 4, fontSize: 14 },
  btn: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid #111",
    background: "#111",
    color: "white",
    cursor: "pointer",
    fontWeight: 700,
    whiteSpace: "nowrap",
  },
  btnDanger: {
    padding: "8px 10px",
    borderRadius: 12,
    border: "1px solid #d33",
    background: "white",
    color: "#d33",
    cursor: "pointer",
    fontWeight: 900,
  },
  empty: {
    border: "1px dashed #ccc",
    borderRadius: 14,
    padding: 14,
    color: "#666",
  },
  actions: { display: "flex", alignItems: "center", gap: 8 },
  smallBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    border: "1px solid #ddd",
    background: "white",
    cursor: "pointer",
    fontWeight: 900,
    fontSize: 16,
  },
  qty: { minWidth: 20, textAlign: "center", fontWeight: 800 },
  smallBtnDanger: {
    width: 34,
    height: 34,
    borderRadius: 10,
    border: "1px solid #d33",
    background: "white",
    cursor: "pointer",
    fontWeight: 900,
    color: "#d33",
  },
  totalBox: {
    marginTop: 12,
    padding: 12,
    borderRadius: 14,
    border: "1px solid #eee",
    background: "#fafafa",
    display: "flex",
    justifyContent: "space-between",
  },
};