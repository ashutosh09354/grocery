import React, { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ChevronDown, Filter, MapPin, MessageCircle, Search, Star, X } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { catalog, categories, productSubcategories } from "../../data/products";
import { StockStatus } from "../../components/StatusBadge";
import { useCart } from "../../context/CartContext";

const locations = ["New Delhi", "All India", "Delhi", "Gurugram", "Noida"];
const priceBuckets = [
  ["all", "All prices"],
  ["0-100", "Under ₹100"],
  ["100-300", "₹100 – ₹300"],
  ["300-500", "₹300 – ₹500"],
  ["500+", "₹500+"]
];

export default function Marketplace() {
  const [params, setParams] = useSearchParams();
  const { addToCart } = useCart();

  const requestedCategory = params.get("category") || "All";
  const initialCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : requestedCategory && productSubcategories[requestedCategory] ? "Grocery" : "All";

  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(params.get("q") || "");
  const [subcategory, setSubcategory] = useState("");
  const [price, setPrice] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [rating, setRating] = useState("all");
  const [location, setLocation] = useState("New Delhi");

  useEffect(() => {
    const urlQuery = params.get("q") || "";
    setQuery(currentQuery => currentQuery === urlQuery ? currentQuery : urlQuery);
  }, [params]);

  const setSearch = value => {
    setQuery(value);
    setParams(prev => {
      if (value) prev.set("q", value);
      else prev.delete("q");
      return prev;
    });
  };

  const selectCategory = value => {
    setCategory(value);
    setSubcategory("");
    setParams(prev => {
      if (value === "All") prev.delete("category");
      else prev.set("category", value);
      return prev;
    });
  };

  const clearFilters = () => {
    setCategory("All");
    setSubcategory("");
    setPrice("all");
    setAvailability("all");
    setRating("all");
    setSearch("");
  };

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();

    return catalog.filter(product => {
      const searchMatch = !text ||
        product.name.toLowerCase().includes(text) ||
        product.category.toLowerCase().includes(text) ||
        product.brand.toLowerCase().includes(text) ||
        product.description.toLowerCase().includes(text);

      const categoryMatch = category === "All" || product.category === category;
      const subcategoryMatch = !subcategory || product.subcategory === subcategory;

      let priceMatch = true;
      if (price === "0-100") priceMatch = product.price < 100;
      if (price === "100-300") priceMatch = product.price >= 100 && product.price <= 300;
      if (price === "300-500") priceMatch = product.price > 300 && product.price <= 500;
      if (price === "500+") priceMatch = product.price > 500;

      const availabilityMatch =
        availability === "all" ||
        (availability === "in-stock" && product.stock > 0) ||
        (availability === "out-stock" && product.stock === 0);

      const ratingMatch = rating === "all" || product.rating >= Number(rating);
      return searchMatch && categoryMatch && subcategoryMatch && priceMatch && availabilityMatch && ratingMatch;
    });
  }, [query, category, subcategory, price, availability, rating]);

  const activeCount = [
    category !== "All",
    Boolean(subcategory),
    price !== "all",
    availability !== "all",
    rating !== "all"
  ].filter(Boolean).length;

  const subs = category === "All" ? [] : (productSubcategories[category] || []);

  return (
    <main className="retailer-results">
      <div className="results-searchbar">
        <div className="result-search-input">
          <Search size={18}/>
          <input value={query} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === "Enter" && setSearch(e.currentTarget.value)} placeholder="Search products, brands or suppliers..."/>
          {query && <button type="button" className="search-clear" onClick={() => setSearch("")}><X size={14}/></button>}
          <button type="button" onClick={() => setSearch(query)}>Search</button>
        </div>
        <Link className="post-requirement-mini" to="/help?topic=requirement">Post Requirement</Link>
      </div>

      <div className="location-row">
        <MapPin size={15}/>
        {locations.map(item => <button key={item} className={location===item ? "location-chip active":"location-chip"} onClick={() => setLocation(item)}>{item}</button>)}
      </div>

      <div className="results-heading">
        <div>
          <div className="eyebrow">WHOLESALE MARKETPLACE</div>
          <h1>{query ? `Results for “${query}”` : "Products & suppliers"}</h1>
          <p>{filtered.length} products match your current filters</p>
        </div>
        <button className="clear-filters" onClick={clearFilters}>Clear all filters</button>
      </div>

      <div className="active-filter-row">
        {activeCount > 0 && <span className="active-filter-label"><Filter size={13}/> {activeCount} filters applied</span>}
        {category !== "All" && <button onClick={() => selectCategory("All")}>Category: {category} ×</button>}
        {subcategory && <button onClick={() => setSubcategory("")}>Subcategory: {subcategory} ×</button>}
        {price !== "all" && <button onClick={() => setPrice("all")}>Price ×</button>}
        {availability !== "all" && <button onClick={() => setAvailability("all")}>Availability ×</button>}
        {rating !== "all" && <button onClick={() => setRating("all")}>Rating ×</button>}
      </div>

      <div className="results-layout">
        <aside className="results-filters sticky-filter-panel">
          <div className="filter-title"><b>Filters</b><button onClick={clearFilters}>Clear</button></div>

          <div className="filter-block">
            <b>Category</b>
            <div className="filter-select-wrap">
              <select value={category} onChange={e => selectCategory(e.target.value)}>
                {categories.map(item => <option key={item}>{item}</option>)}
              </select><ChevronDown size={14}/>
            </div>
          </div>

          {subs.length > 0 && (
            <div className="filter-block">
              <b>Subcategory</b>
              {subs.map(item => <label key={item}><input type="radio" name="subcategory" checked={subcategory===item} onChange={() => setSubcategory(item)}/>{item}</label>)}
              {subcategory && <button className="filter-link" onClick={() => setSubcategory("")}>All subcategories</button>}
            </div>
          )}

          <div className="filter-block">
            <b>Price range</b>
            {priceBuckets.map(([value,label]) => <label key={value}><input type="radio" name="price" checked={price===value} onChange={() => setPrice(value)}/>{label}</label>)}
          </div>

          <div className="filter-block">
            <b>Availability</b>
            <label><input type="radio" name="availability" checked={availability==="all"} onChange={() => setAvailability("all")}/>All</label>
            <label><input type="radio" name="availability" checked={availability==="in-stock"} onChange={() => setAvailability("in-stock")}/>In stock</label>
            <label><input type="radio" name="availability" checked={availability==="out-stock"} onChange={() => setAvailability("out-stock")}/>Out of stock</label>
          </div>

          <div className="filter-block">
            <b>Supplier rating</b>
            {[4.5,4,3.5].map(value => <label key={value}><input type="radio" name="rating" checked={rating===String(value)} onChange={() => setRating(String(value))}/><Star size={12} fill="currentColor"/> {value} & above</label>)}
          </div>
        </aside>

        <section className="result-list product-results-scroll">
          {filtered.map(product => (
            <article className="b2b-listing" key={product.id}>
              <Link to={`/product/${product.id}`} className="listing-visual">
                {product.image ? <img src={product.image} alt={product.name} onError={e => {e.currentTarget.style.display="none"; e.currentTarget.nextElementSibling.style.display="flex";}}/> : null}
                <span className="listing-image-fallback" style={{display: product.image ? "none" : "flex"}}>{product.emoji}</span>
              </Link>

              <div className="listing-main">
                <div className="listing-topline"><StockStatus stock={product.stock}/><span>Available in {location}</span></div>
                <h2><Link to={`/product/${product.id}`}>{product.name}</Link></h2>
                <p className="listing-meta">{product.brand} · {product.pack} · {product.category}</p>
                <div className="listing-price">₹{product.price} <small>/ Pack</small></div>
                <div className="listing-seller"><Link to={`/supplier/${product.supplierId}`}><b>FreshMart Wholesale</b></Link><span className="verified"><CheckCircle2 size={12}/> Verified Supplier</span></div>
                <div className="listing-location"><MapPin size={13}/> Delhi · {product.rating}★ · {product.ratingCount} reviews · 98% response</div>
                <div className="listing-specs"><span>MOQ: {product.moq} Pack</span><span>GST invoice</span><span>Bulk pricing</span></div>
              </div>

              <div className="listing-actions">
                <button className="primary" onClick={() => alert(`Price enquiry sent for ${product.name}.`)}>Get Best Price</button>
                <button className="secondary" onClick={() => window.location.href="tel:+919876543210"}>Call Now</button>
                <Link className="chat-btn" to="/messages"><MessageCircle size={15}/> Chat</Link>
                <button className="add-cart-btn" disabled={!product.stock} onClick={() => addToCart(product)}>{product.stock ? "Add to cart" : "Out of stock"}</button>
              </div>
            </article>
          ))}
          {!filtered.length && <div className="empty"><h2>No products match these filters</h2><p>Clear one or more filters and try again.</p><button className="primary" onClick={clearFilters}>Clear filters</button></div>}
        </section>
      </div>
    </main>
  );
}