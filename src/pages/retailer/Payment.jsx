import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, CreditCard, MapPin, ShieldCheck, Smartphone, Truck, Building2, Phone } from "lucide-react";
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
  const [method, setMethod] = useState("upi");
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

    const newOrder = {
      id: makeOrderNumber(),
      retailer: "Sharma General Store",
      items: cart.reduce((sum, item) => sum + item.qty, 0),
      amount: total,
      status: method === "cod" ? "Pending" : "Processing",
      date: new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
    };

    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem("grocerhub-orders") || "[]");
      localStorage.setItem("grocerhub-orders", JSON.stringify([newOrder, ...existing]));
      setOrderNumber(newOrder.id);
      setProcessing(false);
      clearCart();
    }, 700);
  };

  if (!cart.length && !orderNumber) {
    return (
      <main className="content">
        <div className="empty">
          <h2>Your cart is empty</h2>
          <p>Add products before proceeding to payment.</p>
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
          <div className="eyebrow">ORDER CONFIRMED</div>
          <h1>Payment completed successfully</h1>
          <p>Your order has been placed and sent to the wholesaler for processing.</p>
          <div className="success-order"><span>Order number</span><b>{orderNumber}</b></div>
          <button className="primary" onClick={() => navigate("/orders")}>View my orders</button>
        </div>
      </main>
    );
  }

  return (
    <main className="content">
      <Link className="back-link" to="/cart"><ArrowLeft size={16}/> Back to cart</Link>
      <PageHeader eyebrow="CHECKOUT" title="Payment" subtitle="Review your cart, delivery details and payment method." />
      <div className="checkout-steps"><span className="done"><CheckCircle2 size={16}/> Cart</span><i></i><span className="current">2 <b>Checkout</b></span><i></i><span>3 <b>Confirmation</b></span></div>

      <form className="checkout-layout" onSubmit={placeOrder}>
        <section className="panel checkout-form">
        <div className="delivery-heading">
          <div className="checkout-title"><span className="checkout-title-icon"><Truck size={17}/></span><div><h2>Delivery details</h2><p>Where should we deliver your wholesale order?</p></div></div>
          <span className="delivery-badge"><MapPin size={13}/> Delhi NCR</span>
        </div>
        <div className="form-grid">
          <div className="field wide-field"><label><Building2 size={13}/>Business / Store name</label><input className="input" defaultValue="Sharma General Store" required/></div>
          <div className="field"><label><Phone size={13}/>Phone</label><input className="input" defaultValue="+91 98765 43210" required/></div>
          <div className="field"><label><MapPin size={13}/>City</label><input className="input" defaultValue="Delhi" required/></div>
          <div className="field wide-field"><label><MapPin size={13}/>Delivery address</label><textarea className="textarea" defaultValue="Shop 14, Main Market, Delhi" required/></div>
        </div>

          <h2 className="checkout-title checkout-section-title"><span className="checkout-title-icon"><CreditCard size={17}/></span>Payment method</h2>
          <div className="payment-methods">
            <button type="button" className={`payment-method ${method === "upi" ? "selected" : ""}`} onClick={() => setMethod("upi")}><Smartphone size={20}/><div><b>UPI</b><span>Google Pay, PhonePe, Paytm</span></div></button>
            <button type="button" className={`payment-method ${method === "card" ? "selected" : ""}`} onClick={() => setMethod("card")}><CreditCard size={20}/><div><b>Card</b><span>Credit or debit card</span></div></button>
            <button type="button" className={`payment-method ${method === "cod" ? "selected" : ""}`} onClick={() => setMethod("cod")}><MapPin size={20}/><div><b>Cash on delivery</b><span>Pay when your order arrives</span></div></button>
          </div>

          {method === "upi" && <div className="field"><label>UPI ID</label><input className="input" placeholder="yourname@upi" required/></div>}
          {method === "card" && <div className="form-grid"><div className="field wide-field"><label>Card number</label><input className="input" inputMode="numeric" placeholder="1234 5678 9012 3456" required/></div><div className="field"><label>Expiry</label><input className="input" placeholder="MM/YY" required/></div><div className="field"><label>CVV</label><input className="input" inputMode="numeric" placeholder="123" required/></div></div>}

          <div className="secure-note"><ShieldCheck size={17}/> Secure checkout with encrypted payment details.</div>
        </section>

        <aside className="panel summary checkout-summary">
          <div className="summary-heading"><div><span className="eyebrow">YOUR ORDER</span><h2>Order summary</h2></div><span className="summary-count">{cart.reduce((sum, item) => sum + item.qty, 0)} items</span></div>
          <div className="checkout-items">{cart.map(item => <div key={item.product.id}><span>{item.product.name}<small>Qty: {item.qty} · {item.product.pack}</small></span><b>₹{(item.product.price * item.qty).toLocaleString()}</b></div>)}</div>
          <hr/>
          <div className="summary-line"><span>Delivery</span><b className="free-delivery">FREE</b></div>
          <div className="total"><span>Total payable</span><strong>₹{total.toLocaleString()}</strong></div>
          <button className="primary full" disabled={processing}>{processing ? "Processing payment..." : "Pay & place order"} <ArrowRight size={17}/></button>
          <div className="summary-secure"><ShieldCheck size={14}/> Safe and secure wholesale checkout</div>
        </aside>
      </form>
    </main>
  );
}