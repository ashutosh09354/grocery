import React, { useState } from "react";
import { Check, Edit3, MapPin, MoreHorizontal, Plus, Trash2, X } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import { retailers as seedRetailers } from "../../data/retailers";

export default function Retailers() {
  const [items, setItems] = useState(seedRetailers);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [menu, setMenu] = useState(null);

  const save = (retailer) => {
    if (editing) {
      setItems((current) => current.map((item) => item.name === editing.name ? retailer : item));
    } else {
      setItems((current) => [...current, { ...retailer, orders: "0 orders", spent: "₹0" }]);
    }
    setShowForm(false);
    setEditing(null);
  };

  const remove = (name) => {
    setItems((current) => current.filter((item) => item.name !== name));
    setMenu(null);
  };

  return (
    <main className="content">
      <PageHeader
        eyebrow="CUSTOMERS"
        title="Retailers"
        subtitle="Manage your connected retail partners."
        action={<button className="primary" onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={17} /> Add retailer</button>}
      />

      <div className="retailer-grid">
        {items.map((retailer) => (
          <div className="retailer-card" key={retailer.name}>
            <div className="retailer-top">
              <div className="avatar large">{retailer.name[0]}</div>
              <div className="menu-cell">
                <button className="icon-btn" onClick={() => setMenu(menu === retailer.name ? null : retailer.name)}><MoreHorizontal /></button>
                {menu === retailer.name && (
                  <div className="action-menu">
                    <button onClick={() => { setEditing(retailer); setShowForm(true); setMenu(null); }}><Edit3 size={14}/> Edit</button>
                    <button onClick={() => remove(retailer.name)} className="danger"><Trash2 size={14}/> Delete</button>
                  </div>
                )}
              </div>
            </div>
            <h3>{retailer.name}</h3>
            <p><MapPin size={14} /> {retailer.location}</p>
            <div className="retailer-stats">
              <span><b>{retailer.orders}</b><small>Orders</small></span>
              <span><b>{retailer.spent}</b><small>Total spent</small></span>
            </div>
            <button className="secondary full" onClick={() => setViewing(retailer)}>View retailer</button>
          </div>
        ))}
      </div>

      {showForm && <RetailerForm retailer={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSave={save} />}
      {viewing && (
        <div className="modal-backdrop">
          <div className="modal">
            <div className="modal-head"><div><div className="eyebrow">RETAILER</div><h2>{viewing.name}</h2><p>Retail partner profile</p></div><button className="icon-btn" onClick={() => setViewing(null)}><X/></button></div>
            <div className="profile-card"><div className="avatar large">{viewing.name[0]}</div><div><b>{viewing.name}</b><p><MapPin size={14}/> {viewing.location}</p></div></div>
            <div className="order-detail">
              <div><span>Total orders</span><b>{viewing.orders}</b></div>
              <div><span>Total spent</span><b>{viewing.spent}</b></div>
              <div><span>Account status</span><b className="positive">Active</b></div>
            </div>
            <div className="modal-actions"><button className="primary" onClick={() => setViewing(null)}>Done</button></div>
          </div>
        </div>
      )}
    </main>
  );
}

function RetailerForm({ retailer, onClose, onSave }) {
  const [form, setForm] = useState(retailer || { name: "", location: "" });
  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={(e) => { e.preventDefault(); if (!form.name.trim() || !form.location.trim()) return alert("Enter retailer name and location."); onSave(form); }}>
        <div className="modal-head"><div><h2>{retailer ? "Edit retailer" : "Add retailer"}</h2><p>Add or update your retail partner.</p></div><button type="button" className="icon-btn" onClick={onClose}>×</button></div>
        <div className="field"><label>Retailer name</label><input className="input" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="e.g. Sharma General Store" /></div>
        <div className="field"><label>Location</label><input className="input" value={form.location} onChange={(e) => update("location", e.target.value)} placeholder="e.g. Delhi" /></div>
        <div className="modal-actions"><button type="button" className="secondary" onClick={onClose}>Cancel</button><button className="primary" type="submit"><Check size={16}/> Save retailer</button></div>
      </form>
    </div>
  );
}
