import React from "react";
import { ArrowRight, Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import PageHeader from "../../components/PageHeader";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const navigate = useNavigate();
  const { items, itemCount, updateQuantity, removeFromCart } = useCart();

  const cart = items
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.productId) }))
    .filter((item) => item.product);

  const total = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  return (
    <main className="content cart-page">
      <PageHeader eyebrow="PURCHASE" title="Your cart" subtitle={`${itemCount} items selected for wholesale order.`} />
      {!cart.length ? (
        <div className="empty"><ShoppingCart size={42}/><h2>Your cart is empty</h2><p>Add products from the marketplace.</p><Link className="primary" to="/marketplace">Browse products</Link></div>
      ) : (
        <div className="cart-layout">
          <section className="panel cart-items">
            {cart.map((item) => (
              <div className="cart-row" key={item.product.id}>
                <div className="product-emoji big">{item.product.emoji}</div>
                <div className="cart-info"><h3>{item.product.name}</h3><span>{item.product.pack} · ₹{item.product.price} / pack</span></div>
                <div className="qty-control">
                  <button onClick={() => updateQuantity(item.product.id, item.qty - 1)}><Minus size={15}/></button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQuantity(item.product.id, item.qty + 1)}><Plus size={15}/></button>
                </div>
                <b>₹{(item.product.price * item.qty).toLocaleString()}</b>
                <button className="icon-btn" onClick={() => removeFromCart(item.product.id)}><Trash2 size={17}/></button>
              </div>
            ))}
          </section>

          <aside className="panel summary">
            <h2>Order summary</h2>
            <div><span>Subtotal</span><b>₹{total.toLocaleString()}</b></div>
            <div><span>Delivery</span><b>Free</b></div>
            <hr />
            <div className="total"><span>Total</span><strong>₹{total.toLocaleString()}</strong></div>
            <button className="primary full" onClick={() => navigate("/payment")}>Proceed to payment <ArrowRight size={17}/></button>
          </aside>
        </div>
      )}
    </main>
  );
}
