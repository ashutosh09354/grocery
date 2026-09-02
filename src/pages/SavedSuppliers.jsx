import React, { useState } from "react";
import { Heart, MapPin, MessageCircle, Star, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { suppliers } from "../data/suppliers";

export default function SavedSuppliers() {
  const [saved, setSaved] = useState(() => JSON.parse(localStorage.getItem("grocerhub-suppliers") || "[]"));

  const remove = id => {
    const next = saved.filter(item => item !== id);
    localStorage.setItem("grocerhub-suppliers", JSON.stringify(next));
    setSaved(next);
  };

  const items = suppliers.filter(item => saved.includes(item.id));
  const displayed = items.length ? items : suppliers;

  return <main className="content">
    <PageHeader eyebrow="SUPPLIERS" title="Saved Suppliers" subtitle={items.length ? "Your saved wholesale partners." : "Save suppliers from their profiles to build your preferred list."}/>
    {!items.length && <div className="empty saved-empty"><Heart size={34}/><h2>No saved suppliers yet</h2><p>Browse supplier profiles and save the businesses you want to work with.</p><Link className="primary" to="/marketplace">Find Suppliers</Link></div>}
    <div className="saved-grid">
      {displayed.map(supplier => <div className="saved-card" key={supplier.id}>
        <div className="saved-card-head"><div className="saved-heart"><Heart size={17} fill={items.length ? "currentColor":"none"}/></div><div className="supplier-mini-logo">✓</div></div>
        <h3>{supplier.name}</h3><p><MapPin size={13}/> {supplier.city}, {supplier.state}</p><b><Star size={12} fill="currentColor"/> {supplier.rating} · {supplier.reviews} reviews</b>
        <div className="saved-actions"><Link className="primary" to={`/supplier/${supplier.id}`}>View Supplier</Link><Link className="secondary" to="/messages"><MessageCircle size={14}/> Message</Link>{items.length>0 && <button className="icon-btn" onClick={()=>remove(supplier.id)}><Trash2 size={15}/></button>}</div>
      </div>)}
    </div>
  </main>;
}