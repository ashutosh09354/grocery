import React, { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Heart, MessageCircle, Minus, PackageCheck, Phone, Plus, ShieldCheck, Star, Truck } from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { catalog } from "../../data/products";
import { StockStatus } from "../../components/StatusBadge";
import { useCart } from "../../context/CartContext";

export default function ProductDetails() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = catalog.find(item => String(item.id) === String(productId));
  const [qty, setQty] = useState(1);
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("grocerhub-wishlist") || "[]").includes(Number(productId)));
  const [tab, setTab] = useState("details");

  if (!product) return <main className="content"><div className="empty"><h2>Product not found</h2><Link className="primary" to="/marketplace">Back to marketplace</Link></div></main>;

  const wishlistToggle = () => {
    const current = JSON.parse(localStorage.getItem("grocerhub-wishlist") || "[]");
    const next = saved ? current.filter(id => id !== product.id) : [...new Set([...current, product.id])];
    localStorage.setItem("grocerhub-wishlist", JSON.stringify(next));
    setSaved(!saved);
  };

  const priceTotal = product.price * qty;

  return (
    <main className="content product-details-page">
      <Link className="back-link" to="/marketplace"><ArrowLeft size={16}/> Back to marketplace</Link>

      <div className="product-detail-b2b">
        <div className="detail-visual">
          {product.image ? <img src={product.image} alt={product.name} onError={e => {e.currentTarget.style.display="none"; e.currentTarget.nextElementSibling.style.display="flex";}}/> : null}
          <span className="detail-image-fallback" style={{display: product.image ? "none":"flex"}}>{product.emoji}</span>
        </div>
        <div className="detail-copy">
          <div className="eyebrow">{product.category}</div>
          <h1>{product.name}</h1>
          <div className="detail-seller-line">
            <span><CheckCircle2 size={14}/> Verified Supplier</span>
            <span><Star size={13} fill="currentColor"/> {product.rating}</span>
            <span>{product.ratingCount} reviews</span>
          </div>
          <p className="detail-description">{product.description}</p>
          <div className="detail-meta"><StockStatus stock={product.stock}/><span>{product.pack}</span><span>Brand: {product.brand}</span><span>MOQ: {product.moq}</span></div>
          <div className="detail-price">₹{product.price}<small>/ pack</small></div>
          <div className="wholesale-note"><ShieldCheck size={16}/><span>Wholesale / B2B pricing</span><b>₹{priceTotal.toLocaleString()} total</b></div>
          <div className="quantity-row"><b>Quantity</b><div className="qty-control"><button onClick={() => setQty(v => Math.max(1, v-1))}><Minus size={15}/></button><span>{qty}</span><button onClick={() => setQty(v => v+1)}><Plus size={15}/></button></div></div>
          <div className="detail-actions">
            <button className="primary" disabled={!product.stock} onClick={() => {addToCart(product, qty); navigate("/cart");}}>Add to Cart</button>
            <button className="secondary" disabled={!product.stock} onClick={() => {addToCart(product, qty); navigate("/payment");}}>Buy Now</button>
            <button className={`secondary wishlist-btn ${saved ? "saved":""}`} onClick={wishlistToggle}><Heart size={16} fill={saved ? "currentColor":"none"}/> {saved ? "Saved" : "Save"}</button>
            <button className="secondary" onClick={() => alert("Calling FreshMart Wholesale")}><Phone size={16}/> Call</button>
            <Link className="secondary" to="/messages"><MessageCircle size={16}/> Message</Link>
          </div>
        </div>
      </div>

      <div className="supplier-profile-strip">
        <div className="supplier-mini-logo">FM</div>
        <div><b>FreshMart Wholesale</b><p><CheckCircle2 size={13}/> Verified Supplier · Delhi, India · 240+ Products</p></div>
        <Link className="secondary" to={`/supplier/${product.supplierId}`}>View Supplier</Link>
      </div>

      <section className="product-info-tabs panel">
        <div className="detail-tabs">
          {[
            ["details","Product Details"],["specs","Specifications"],["ingredients","Ingredients"],["packaging","Packaging"],["shipping","Shipping & Delivery"],["returns","Returns & Refunds"],["reviews","Customer Reviews"]
          ].map(([id,label]) => <button key={id} className={tab===id ? "detail-tab active":"detail-tab"} onClick={() => setTab(id)}>{label}</button>)}
        </div>

        {tab === "details" && <InfoGrid values={[
          ["Product name", product.name],["Brand", product.brand],["Category", product.category],["Pack size", product.pack],["Availability", product.stock ? "In stock" : "Out of stock"],["Minimum order quantity", `${product.moq} packs`]
        ]}/>}
        {tab === "specs" && <InfoGrid values={[["Wholesale price", `₹${product.price} / pack`],["Supplier", "FreshMart Wholesale"],["Supplier location", "Delhi, India"],["Rating", `${product.rating} / 5`],["Review count", `${product.ratingCount}`],["Stock", `${product.stock} units`]]}/>}
        {tab === "ingredients" && <div className="detail-text-panel">{product.ingredients}</div>}
        {tab === "packaging" && <div className="detail-text-panel">{product.packaging}</div>}
        {tab === "shipping" && <div className="detail-text-panel"><Truck size={18}/><span>{product.shipping}</span></div>}
        {tab === "returns" && <div className="detail-text-panel"><PackageCheck size={18}/><span>{product.returns}</span></div>}
        {tab === "reviews" && <ReviewSection product={product}/>}
      </section>
    </main>
  );
}

function InfoGrid({values}) {
  return <div className="detail-spec-grid">{values.map(([label,value]) => <div key={label}><span>{label}</span><b>{value}</b></div>)}</div>;
}

function ReviewSection({product}) {
  const [reviews, setReviews] = useState(() => {
    const saved = JSON.parse(localStorage.getItem(`grocerhub-reviews-${product.id}`) || "[]");
    return [...saved, ...product.reviews];
  });
  const [showForm, setShowForm] = useState(false);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  const average = reviews.reduce((sum,r) => sum+r.rating,0) / reviews.length;
  const submit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    const review = {id:Date.now(),name:"You",date:new Date().toLocaleDateString("en-IN"),rating,text:text.trim()};
    const saved = JSON.parse(localStorage.getItem(`grocerhub-reviews-${product.id}`) || "[]");
    localStorage.setItem(`grocerhub-reviews-${product.id}`, JSON.stringify([review,...saved]));
    setReviews(current => [review,...current]);
    setText(""); setRating(5); setShowForm(false);
  };

  return <div className="reviews-wrap">
    <div className="reviews-summary">
      <div className="average-rating"><strong>{average.toFixed(1)}</strong><div className="stars">{[1,2,3,4,5].map(i => <Star key={i} size={15} fill={i<=Math.round(average)?"currentColor":"none"}/>)}</div><span>{reviews.length} reviews</span></div>
      <div className="rating-bars">
        {[5,4,3,2,1].map(value => {
          const count = reviews.filter(r => r.rating === value).length;
          return <div key={value}><span>{value}★</span><div><i style={{width:`${Math.round((count/reviews.length)*100)}%`}}/></div><small>{count}</small></div>;
        })}
      </div>
      <button className="primary" onClick={() => setShowForm(v => !v)}>{showForm ? "Close" : "Write Review"}</button>
    </div>
    {showForm && <form className="review-form" onSubmit={submit}>
      <label>Your rating</label><div className="review-stars">{[1,2,3,4,5].map(i => <button type="button" key={i} onClick={() => setRating(i)}><Star size={19} fill={i<=rating?"currentColor":"none"}/></button>)}</div>
      <label>Your review</label><textarea className="textarea" value={text} onChange={e=>setText(e.target.value)} placeholder="Share your experience with this product" required/>
      <button className="primary" type="submit">Publish Review</button>
    </form>}
    <div className="review-list">{reviews.map(review => <article className="review-item" key={review.id}><div className="review-head"><b>{review.name}</b><span>{review.date}</span><span className="review-stars small">{[1,2,3,4,5].map(i=><Star key={i} size={12} fill={i<=review.rating?"currentColor":"none"}/>)}</span></div><p>{review.text}</p></article>)}</div>
  </div>;
}