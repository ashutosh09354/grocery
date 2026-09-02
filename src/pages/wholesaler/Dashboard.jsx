import React from "react";
import { AlertTriangle, Boxes, CheckCircle2, Package, Plus, ShoppingCart, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import StatCard from "../../components/StatCard";
import OrderTable from "../../components/OrderTable";
import { StockStatus } from "../../components/StatusBadge";
import { products } from "../../data/products";
import { orders } from "../../data/orders";

export default function Dashboard() {
  return (
    <main className="content">
      <PageHeader
        eyebrow="WHOLESALER"
        title="Good morning, FreshMart"
        subtitle="Here's what's happening with your wholesale business today."
        action={<Link className="primary" to="/products"><Plus size={17} /> Add product</Link>}
      />

      <div className="stats-grid">
        <StatCard icon={Package} label="Total Products" value="245" change="+8.2% this month" />
        <StatCard icon={CheckCircle2} label="In Stock" value="220" change="Healthy inventory" />
        <StatCard icon={AlertTriangle} label="Low Stock" value="12" change="Needs attention" warning />
        <StatCard icon={ShoppingCart} label="Pending Orders" value="18" change="+12% today" />
      </div>

      <div className="two-col">
        <section className="panel">
          <div className="panel-head">
            <div><h2>Recent orders</h2><p>Latest retailer purchases</p></div>
            <Link className="text-btn" to="/orders">View all <ArrowRight size={15} /></Link>
          </div>
          <OrderTable orders={orders} />
        </section>

        <section className="panel">
          <div className="panel-head">
            <div><h2>Inventory overview</h2><p>Products needing attention</p></div>
            <Link className="text-btn" to="/inventory">Manage <ArrowRight size={15} /></Link>
          </div>
          <div className="inventory-list">
            {products.slice(0, 5).map((product) => (
              <div className="inventory-row" key={product.id}>
                <div className="product-emoji">{product.emoji}</div>
                <div>
                  <b>{product.name}</b>
                  <small>{product.stock} units available</small>
                </div>
                <StockStatus stock={product.stock} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
