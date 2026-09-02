import React, { useMemo, useState } from "react";
import { Building2, CheckCircle2, Heart, MapPin, MessageCircle, Phone, Search, Star } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import ProductCard from "../../components/ProductCard";
import PageHeader from "../../components/PageHeader";
import { catalog } from "../../data/products";
import { suppliers } from "../../data/suppliers";

export default function SupplierDetails() {
  const { supplierId } = useParams();
  const supplier = suppliers.find(item => item.id === supplierId) || suppliers[0];
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("grocerhub-suppliers") || "[]").includes(supplier.id));
  const [query, setQuery] = useState("");

  const supplierProducts = useMemo(() => catalog.filter(product =>
    product.supplierId === supplier.id &&
    product.name.toLowerCase().includes(query.toLowerCase())
  ), [supplier.id, query]);

  const toggleSave = () => {
    const current = JSON.parse(localStorage.getItem("grocerhub-suppliers") || "[]");
    const next = saved ? current.filter(id => id !== supplier.id) : [...new Set([...current, supplier.id])];
    localStorage.setItem("grocerhub-suppliers", JSON.stringify(next));
    setSaved(v => !v);
  };

  return <main className="content">
    <div className="supplier-detail-header">
      <div className="supplier-avatar-large"><Building2 size={34}/></div>
      <div className="supplier-identity"><div className="verified"><CheckCircle2 size={13}/> Verified Supplier</div><h1>{supplier.name}</h1><p><MapPin size={14}/> {supplier.city}, {supplier.state} · {supplier.response} response rate</p></div>
      <div className="supplier-header-actions"><button className={`secondary ${saved ? "saved":""}`} onClick={toggleSave}><Heart size={15} fill={saved?"currentColor":"none"}/> {saved?"Saved":"Save Supplier"}</button><Link className="primary" to="/messages"><MessageCircle size={15}/> Message</Link><button className="secondary" onClick={() => window.location.href=`tel:${supplier.phone.replace(/\s/g,"")}`}><Phone size={15}/> Contact</button></div>
    </div>

    <div className="supplier-overview-grid">
      <section className="panel supplier-about"><h2>About the supplier</h2><p>{supplier.description}</p><div className="supplier-facts"><span><b>{supplier.minimumOrder}</b><small>Minimum order</small></span><span><b>{supplier.categories.length}</b><small>Categories</small></span><span><b>{supplier.response}</b><small>Response rate</small></span><span><b><Star size={13} fill="currentColor"/> {supplier.rating}</b><small>{supplier.reviews} reviews</small></span></div></section>
      <aside className="panel supplier-contact"><h2>Business information</h2><p><MapPin size={14}/> {supplier.city}, {supplier.state}</p><p><Phone size={14}/> {supplier.phone}</p><p>✉ {supplier.email}</p><p>🚚 {supplier.delivery}</p></aside>
    </div>

    <div className="supplier-products-head"><div><h2>Products from {supplier.name}</h2><p>{supplierProducts.length} products</p></div><div className="table-search supplier-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search supplier products"/></div></div>
    <div className="product-grid supplier-products-grid">{supplierProducts.map(product => <ProductCard key={product.id} product={product}/>)}</div>

    <section className="panel supplier-policies"><h2>Supplier information & policies</h2><div className="supplier-policy-grid"><div><b>Categories supplied</b><p>{supplier.categories.join(", ")}</p></div><div><b>Delivery</b><p>{supplier.delivery}</p></div><div><b>Verification</b><p>{supplier.verified ? "Verified supplier profile" : "Verification information not available"}</p></div><div><b>Contact</b><p>{supplier.phone} · {supplier.email}</p></div></div></section>
  </main>;
}