import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Banknote, CheckCircle2, MapPin, Phone, Store, Truck, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";

function makeOrderNumber() {
  return `#ORD-${Date.now().toString().slice(-6)}`;
}

export default function Payment() {
  const navigate = useNavigate();
  const { items, clearCart } = useCart();
  const [processing, setProcessing] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  const cart = items
    .map(item => ({ ...item, product: products.find(p => p.id === item.productId) }))
    .filter(item => item.product);

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.qty, 0),
    [cart]
  );

  const placeOrder = (event) => {
    event.preventDefault();
    setProcessing(true);

    const form = new FormData(event.currentTarget);
    const newOrder = {
      id: makeOrderNumber(),
      retailer: form.get("businessName"),
      customerName: form.get("customerName"),
      phone: form.get("phone"),
      email: form.get("email"),
      city: form.get("city"),
      address: form.get("address"),
      notes: form.get("notes"),
      items: cart.reduce((sum, item) => sum + item.qty, 0),
      products: cart.map(item => item.product.name),
      amount: total,
      status: "Pending",
      paymentMethod: "Cash on delivery",
      paymentStatus: "Pay on delivery",
      deliveryStatus: "Order requested",
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };

    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem("grocerhub-orders") || "[]");
      localStorage.setItem("grocerhub-orders", JSON.stringify([newOrder, ...existing]));
      setOrderNumber(newOrder.id);
      setProcessing(false);
      clearCart();
    }, 500);
  };

  if (!cart.length && !orderNumber) {
    return (
      <main className="content">
        <div className="empty">
          <h2>Your cart is empty</h2>
          <p>Add products before requesting an order.</p>
          <Link className="primary" to="/marketplace">Continue shopping</Link>
        </div>
      </main>
    );
  }

  if (orderNumber) {
    return (
      <main className="content">
        <div className="payment-success panel">
          <div className="success-icon"><CheckCircle2 size={40}/></div>
          <div className="eyebrow">ORDER REQUEST RECEIVED</div>
          <h1>Your order request has been sent</h1>
          <p>The wholesaler will contact you to confirm delivery. Payment will be collected by cash on delivery.</p>
          <div className="success-order"><span>Order number</span><b>{orderNumber}</b></div>
          <button className="primary" onClick={() => navigate("/orders")}>View my orders</button>
        </div>
      </main>
    );
  }

  return (
    <main className="content order-request-page">
      <Link className="back-link" to="/cart"><ArrowLeft size={16}/> Back to cart</Link>
      <PageHeader eyebrow="ORDER REQUEST" title="Request your order" subtitle="Share your contact and delivery details. Pay by cash when your order arrives." />
      <div className="checkout-steps"><span className="done"><CheckCircle2 size={16}/> Cart</span><i></i><span className="current">2 <b>Order details</b></span><i></i><span>3 <b>Confirmation</b></span></div>

      <form className="checkout-layout" onSubmit={placeOrder}>
        <section className="panel checkout-form">
          <div className="delivery-heading">
            <div className="checkout-title"><span className="checkout-title-icon"><Truck size={17}/></span><div><h2>Contact and delivery details</h2><p>We will use these details to confirm your wholesale order.</p></div></div>
            <span className="delivery-badge"><MapPin size={13}/> Delhi NCR</span>
          </div>
          <div className="form-grid">
            <div className="field wide-field"><label><Store size={13}/>Business / Store name</label><input name="businessName" className="input" placeholder="Enter your store name" required/></div>
            <div className="field"><label><User size={13}/>Contact person</label><input name="customerName" className="input" placeholder="Enter your name" required/></div>
            <div className="field"><label><Phone size={13}/>Phone number</label><input name="phone" className="input" type="tel" placeholder="Enter phone number" required/></div>
            <div className="field"><label>Email (optional)</label><input name="email" className="input" type="email" placeholder="you@example.com"/></div>
            <div className="field"><label><MapPin size={13}/>City</label><input name="city" className="input" placeholder="Enter city" required/></div>
            <div className="field wide-field"><label><MapPin size={13}/>Delivery address</label><textarea name="address" className="textarea" placeholder="Enter complete delivery address" required/></div>
            <div className="field wide-field"><label>Order notes (optional)</label><textarea name="notes" className="textarea" placeholder="Add delivery instructions or other notes"/></div>
          </div>

          <h2 className="checkout-title checkout-section-title"><span className="checkout-title-icon"><Banknote size={17}/></span>Payment method</h2>
          <div className="payment-methods">
            <div className="payment-method selected"><Banknote size={20}/><div><b>Cash on delivery</b><span>Pay the wholesaler when your order arrives</span></div></div>
          </div>
          <div className="secure-note"><Truck size={17}/> Your order will be sent to the wholesaler for confirmation before dispatch.</div>
        </section>

        <aside className="panel summary checkout-summary">
          <div className="summary-heading"><div><span className="eyebrow">YOUR REQUEST</span><h2>Order summary</h2></div><span className="summary-count">{cart.reduce((sum, item) => sum + item.qty, 0)} items</span></div>
          <div className="checkout-items">{cart.map(item => <div key={item.product.id}><span>{item.product.name}<small>Qty: {item.qty} · {item.product.pack}</small></span><b>₹{(item.product.price * item.qty).toLocaleString()}</b></div>)}</div>
          <hr/>
          <div className="summary-line"><span>Payment</span><b className="free-delivery">CASH ON DELIVERY</b></div>
          <div className="total"><span>Total order value</span><strong>₹{total.toLocaleString()}</strong></div>
          <button className="primary full" disabled={processing}>{processing ? "Placing order..." : "Place order"} <ArrowRight size={17}/></button>
          <div className="summary-secure"><Banknote size={14}/> No online payment required</div>
        </aside>
      </form>
    </main>
  );
}
