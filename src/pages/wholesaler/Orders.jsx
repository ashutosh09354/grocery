import React, { useState } from "react";
import { CheckCircle2, PackageCheck, Truck, X } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import OrderTable from "../../components/OrderTable";
import { orders as seedOrders } from "../../data/orders";

export default function Orders() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("grocerhub-wholesaler-orders") || "null") || seedOrders);
  const [selected, setSelected] = useState(null);

  const updateOrders = (next) => { setItems(next); localStorage.setItem("grocerhub-wholesaler-orders", JSON.stringify(next)); };

  const action = (order) => {
    if (order.status === "Pending") {
      updateOrders(items.map(item => item.id === order.id ? { ...item, status: "Processing" } : item));
    } else if (order.status === "Processing") {
      updateOrders(items.map(item => item.id === order.id ? { ...item, status: "Shipped" } : item));
    } else {
      setSelected(order);
    }
  };

  const markDelivered = () => {
    updateOrders(items.map(item => item.id === selected.id ? { ...item, status: "Delivered" } : item));
    setSelected((current) => ({ ...current, status: "Delivered" }));
  };

  return (
    <main className="content">
      <PageHeader eyebrow="SALES" title="Orders" subtitle="Accept, ship and track retailer orders." />
      <section className="panel">
        <div className="tabs">
          <button className="tab active">All orders <span>{items.length}</span></button>
          <button className="tab">Pending <span>{items.filter(x => x.status === "Pending").length}</span></button>
          <button className="tab">Processing <span>{items.filter(x => x.status === "Processing").length}</span></button>
          <button className="tab">Shipped <span>{items.filter(x => x.status === "Shipped").length}</span></button>
          <button className="tab">Delivered <span>{items.filter(x => x.status === "Delivered").length}</span></button>
        </div>
        <OrderTable orders={items} action={action} />
      </section>

      {selected && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="modal-head">
              <div><div className="eyebrow">ORDER DETAILS</div><h2>{selected.id}</h2><p>{selected.retailer}</p></div>
              <button className="icon-btn" onClick={() => setSelected(null)}><X /></button>
            </div>
            <div className="order-detail">
              <div><span>Items</span><b>{selected.items}</b></div>
              <div><span>Order amount</span><b>₹{selected.amount.toLocaleString()}</b></div>
              <div><span>Order date</span><b>{selected.date}</b></div>
              <div><span>Current status</span><b>{selected.status}</b></div>
              <div><span>Payment status</span><b>{selected.paymentStatus || "Paid"}</b></div>
              <div><span>Delivery status</span><b>{selected.deliveryStatus || "Processing"}</b></div>
            </div>
            <div className="status-timeline">
              <div className={selected.status !== "Pending" ? "done" : "current"}><CheckCircle2 size={18}/><span>Accepted</span></div>
              <div className={["Shipped","Delivered"].includes(selected.status) ? "done" : ""}><PackageCheck size={18}/><span>Processing</span></div>
              <div className={["Shipped","Delivered"].includes(selected.status) ? "done" : ""}><Truck size={18}/><span>Shipped</span></div>
              <div className={selected.status === "Delivered" ? "done" : ""}><CheckCircle2 size={18}/><span>Delivered</span></div>
            </div>
            <div className="modal-actions">
              <button className="secondary" onClick={() => setSelected(null)}>Close</button>
              {selected.status === "Shipped" && <button className="primary" onClick={markDelivered}>Mark delivered</button>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
