import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, Eye, Package, RotateCcw, Truck, X } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { orders as seedOrders } from "../../data/orders";
import { OrderStatus } from "../../components/StatusBadge";

export default function Orders() {
  const [refresh, setRefresh] = useState(0);
  const [selected, setSelected] = useState(null);

  const items = useMemo(() => {
    const saved = JSON.parse(localStorage.getItem("grocerhub-orders") || "[]");
    return [...saved, ...seedOrders];
  }, [refresh]);

  const cancel = id => {
    const saved = JSON.parse(localStorage.getItem("grocerhub-orders") || "[]");
    const next = saved.map(order => order.id === id && order.status === "Pending" ? { ...order, status:"Cancelled", deliveryStatus:"Cancelled" } : order);
    localStorage.setItem("grocerhub-orders",JSON.stringify(next));
    setRefresh(v=>v+1);
  };

  const reorder = order => {
    localStorage.setItem("grocerhub-reorder", JSON.stringify(order));
    alert(`Reorder list prepared for ${order.id}.`);
  };

  return <main className="content">
    <PageHeader eyebrow="PURCHASE HISTORY" title="My Orders" subtitle="View, track, reorder or cancel your purchases." />
    <section className="panel">
      <div className="panel-head"><div><h2>Order history</h2><p>{items.length} orders</p></div><button className="secondary" onClick={()=>setRefresh(v=>v+1)}>Refresh</button></div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>ORDER</th><th>PRODUCTS</th><th>SUPPLIER</th><th>QTY</th><th>TOTAL</th><th>STATUS</th><th>PAYMENT</th><th>DELIVERY</th><th></th></tr></thead>
          <tbody>
            {items.map(order => (
              <tr key={`${order.id}-${order.date}`}>
                <td><b>{order.id}</b><small className="table-sub">{order.date}</small></td>
                <td><span className="product-list-cell">{order.products?.slice(0,2).join(", ")}{order.products?.length>2 ? ` +${order.products.length-2}`:""}</span></td>
                <td>{order.supplier || "FreshMart Wholesale"}</td>
                <td>{order.items}</td>
                <td><b>₹{order.amount.toLocaleString()}</b></td>
                <td><OrderStatus status={order.status}/></td>
                <td><span className="payment-status">{order.paymentStatus || "Paid"}</span></td>
                <td>{order.deliveryStatus || "Processing"}</td>
                <td><div className="order-actions">
                  <button className="icon-btn" title="View order" onClick={()=>setSelected(order)}><Eye size={15}/></button>
                  <button className="small-btn" onClick={()=>reorder(order)}><RotateCcw size={12}/> Reorder</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    <div className="order-cards">
      <div className="panel order-info-card"><div className="order-info-icon"><Truck size={20}/></div><div><b>Track an order</b><p>Open an order to view its delivery timeline.</p></div></div>
      <div className="panel order-info-card"><div className="order-info-icon"><CheckCircle2 size={20}/></div><div><b>Payment status</b><p>Payment status is shown with each order.</p></div></div>
    </div>

    {selected && <div className="modal-backdrop"><div className="modal order-modal">
      <div className="modal-head"><div><div className="eyebrow">ORDER DETAILS</div><h2>{selected.id}</h2><p>{selected.supplier || "FreshMart Wholesale"}</p></div><button className="icon-btn" onClick={()=>setSelected(null)}><X/></button></div>
      <div className="order-detail">
        <div><span>Products</span><b>{selected.products?.join(", ")}</b></div>
        <div><span>Quantity</span><b>{selected.items}</b></div>
        <div><span>Total amount</span><b>₹{selected.amount.toLocaleString()}</b></div>
        <div><span>Order date</span><b>{selected.date}</b></div>
        <div><span>Payment</span><b>{selected.paymentStatus || "Paid"}</b></div>
        <div><span>Delivery</span><b>{selected.deliveryStatus || "Processing"}</b></div>
      </div>
      <div className="retailer-order-timeline">
        {["Order placed","Confirmed","Shipped","Delivered"].map((step,i)=>{
          const done=(selected.status==="Delivered") || (selected.status==="Shipped"&&i<3) || (selected.status==="Processing"&&i<2) || (selected.status==="Pending"&&i<1);
          return <div className={done?"done":""} key={step}><span>{i+1}</span><b>{step}</b></div>;
        })}
      </div>
      <div className="modal-actions">
        <button className="secondary" onClick={()=>setSelected(null)}>Close</button>
        {selected.status==="Pending" && <button className="secondary danger-outline" onClick={()=>{cancel(selected.id);setSelected(null)}}>Cancel order</button>}
        <button className="primary" onClick={()=>reorder(selected)}><RotateCcw size={14}/> Reorder</button>
      </div>
    </div></div>}
  </main>;
}