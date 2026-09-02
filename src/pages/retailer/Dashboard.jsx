import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Headphones, LockKeyhole, MapPin, MessageCircle, Package, ShieldCheck, Star, Truck, Users } from "lucide-react";
import { Link } from "react-router-dom";
import ProductCard from "../../components/ProductCard";
import { products } from "../../data/products";

const cats = [
  ["Foodgrains & Pulses","foodgrain","🌾"],
  ["Beverages","beverages","🥤"],
  ["Dairy & Bakery","dairy","🥛"],
  ["Edible Oil & Ghee","oil","🫗"],
  ["Spices & Masala","spices","🌶️"],
  ["Dry Fruits & Nuts","dry","🥜"],
  ["Snacks & Namkeen","snacks","🍪"],
  ["Personal Care","care","🧴"],
  ["Household & Cleaning","home","🧽"],
  ["Packaging Materials","pack","📦"]
];

const suppliers = [
  ["Shree Ganesh Traders","Indore, Madhya Pradesh","4.6","245","500+","98%","4+ Yrs"],
  ["Mahadev Distributors","Delhi, Delhi","4.5","189","750+","97%","6+ Yrs"],
  ["Krishna Wholesale","Jaipur, Rajasthan","4.4","156","650+","96%","5+ Yrs"],
  ["Royal Enterprises","Lucknow, Uttar Pradesh","4.6","210","600+","98%","7+ Yrs"]
];

export default function Dashboard() {
  const [showAllCategories, setShowAllCategories] = useState(false);

  return (
    <main className="screenshot-retailer-home">
      <section className="screenshot-main-grid">
        <Link to="/marketplace" className="main-hero-image image-frame">
          <img src="/images/hero-banner.jpg" alt="Your trusted grocery partner"/>
        </Link>
        <div className="hero-side-banners">
          <Link to="/marketplace" className="image-frame"><img src="/images/offer-banner-1.jpg" alt="Buy more and save more"/></Link>
          <Link to="/marketplace" className="image-frame"><img src="/images/offer-banner-3.jpg" alt="Exclusive grocery offers"/></Link>
        </div>
      </section>

      <section className="screenshot-feature-strip">
        <div className="feature-hot"><b>OFFER ZONE</b><span>Up to 15% Off on First Order</span></div>
        <div><b>FREE DELIVERY</b><span>On Orders Above ₹10,000</span></div>
        <div><b>EASY RETURNS</b><span>& Refunds</span></div>
        <div><b>GST INVOICE</b><span>Available</span></div>
        <div><b>SECURE PAYMENTS</b><span>100% Safe & Secure</span></div>
      </section>

      <section className="screenshot-category-section">
        <div className="screenshot-heading">
          <div className="category-heading-title">
            <h2>Browse by category</h2>
            <button
              type="button"
              className="category-view-more"
              onClick={() => setShowAllCategories((visible) => !visible)}
              aria-label={showAllCategories ? "Show fewer categories" : "Show more categories"}
              aria-expanded={showAllCategories}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <Link to="/marketplace">View All <ArrowRight size={14}/></Link>
        </div>
        <div className={`screenshot-category-row${showAllCategories ? " expanded" : ""}`}>
          {cats.map(([name,key,emoji]) => (
            <Link to={`/marketplace?category=${encodeURIComponent(name)}`} className="round-category" key={name}>
              <div className="round-cat-image">{emoji}</div><b>{name}</b>
            </Link>
          ))}
        </div>
      </section>

      <section className="screenshot-products-suppliers">
        <div className="screenshot-panel">
          <div className="screenshot-heading"><h2 className="popular-products-heading">Popular Products</h2><Link to="/marketplace">View All <ArrowRight size={14}/></Link></div>
          <div className="compact-product-row">{products.slice(0,12).map(product => <ProductCard key={product.id} product={product} variant="homepage"/>)}</div>
        </div>
        <div className="screenshot-panel supplier-panel">
          <div className="screenshot-heading"><h2>Top Verified Suppliers</h2><Link to="/marketplace">View All <ArrowRight size={14}/></Link></div>
          <div className="supplier-mini-grid">
            {suppliers.map(([name,city,rating,reviews,productsCount,response,experience]) => (
              <div className="supplier-mini-card" key={name}>
                <div className="supplier-card-top">
                  <div className="supplier-mini-logo">{name.split(" ").map(word => word[0]).join("").slice(0, 3)}</div>
                  <div className="verified-mini"><CheckCircle2 size={11}/> Verified</div>
                </div>
                <b>{name}</b>
                <span><MapPin size={10}/> {city}</span>
                <small><Star size={11} fill="currentColor"/> {rating} <strong>★★★★★</strong> ({reviews})</small>
                <div className="supplier-metrics">
                  <div><ShieldCheck size={15}/><b>{productsCount}</b><span>Products</span></div>
                  <div><Truck size={15}/><b>{response}</b><span>On-Time Delivery</span></div>
                  <div><Users size={15}/><b>{experience}</b><span>Experience</span></div>
                </div>
                <Link to="/marketplace" className="supplier-price-link">Get Best Price <ArrowRight size={14}/></Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="screenshot-trust-row">
        <div className="trust-item trust-suppliers"><div className="trust-icon"><ShieldCheck size={30}/></div><b>2 Lakh+</b><i></i><span>Verified Suppliers</span></div>
        <div className="trust-item trust-products"><div className="trust-icon"><Package size={30}/></div><b>50 Lakh+</b><i></i><span>Products Listed</span></div>
        <div className="trust-item trust-buyers"><div className="trust-icon"><Users size={30}/></div><b>5 Crore+</b><i></i><span>Buyers</span></div>
        <div className="trust-item trust-payments"><div className="trust-icon"><LockKeyhole size={30}/></div><b>100%</b><i></i><span>Secure Payments</span></div>
        <div className="trust-item trust-support"><div className="trust-icon"><Headphones size={30}/></div><b>24×7</b><i></i><span>Customer Support</span></div>
        <div className="trust-item trust-delivery"><div className="trust-icon"><Truck size={30}/></div><b>Pan India</b><i></i><span>Delivery</span></div>
      </section>
    </main>
  );
}
