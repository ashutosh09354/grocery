import React, { useState } from "react";
import { AlertTriangle, Boxes, XCircle, Plus, Minus } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import { StockStatus } from "../../components/StatusBadge";
import { products as seedProducts } from "../../data/products";

export default function Inventory() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("grocerhub-wholesaler-products") || "null") || seedProducts);
  const update = (id, delta) => {
    setItems((current) => { const next = current.map((item) =>
      item.id === id ? { ...item, stock: Math.max(0, item.stock + delta) } : item
    ); localStorage.setItem("grocerhub-wholesaler-products", JSON.stringify(next)); return next; });
  };

  return (
    <main className="content">
      <PageHeader eyebrow="STOCK MANAGEMENT" title="Inventory" subtitle="Monitor and update your product stock levels." />
      <div className="stats-grid three">
        <StatCard icon={Boxes} label="Total Stock Units" value="1,284" change="+6.4% this week" />
        <StatCard icon={AlertTriangle} label="Low Stock Items" value="9" change="Reorder soon" warning />
        <StatCard icon={XCircle} label="Out of Stock" value="3" change="Restock needed" warning />
      </div>

      <section className="panel">
        <div className="table-wrap">
          <table>
            <thead><tr><th>PRODUCT</th><th>STOCK LEVEL</th><th>STATUS</th><th>QUICK UPDATE</th></tr></thead>
            <tbody>
              {items.map((product) => (
                <tr key={product.id}>
                  <td><div className="product-name"><div className="product-emoji">{product.emoji}</div><b>{product.name}</b></div></td>
                  <td><div className="stock-bar"><span style={{ width: `${Math.min(100, product.stock / 2.5)}%` }} /></div><b>{product.stock}</b></td>
                  <td><StockStatus stock={product.stock} /></td>
                  <td><div className="qty-control"><button onClick={() => update(product.id, -10)}><Minus size={15} /></button><span>10</span><button onClick={() => update(product.id, 10)}><Plus size={15} /></button></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
