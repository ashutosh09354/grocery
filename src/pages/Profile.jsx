import React, { useState } from "react";
import { Check, Mail, Phone, Save, ShieldCheck, Store, UserRound } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Profile({ role }) {
  const storageKey = `grocerhub-profile-${role}`;
  const defaults = {
    name: role === "wholesaler" ? "FreshMart Wholesale" : "Sharma General Store",
    email: role === "wholesaler" ? "manager@freshmart.in" : "owner@sharmastore.in",
    phone: "+91 98765 43210",
    city: "Delhi",
    address: role === "wholesaler" ? "Industrial Area, Delhi" : "Main Market, Delhi"
  };
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(() => {
    try { return { ...defaults, ...JSON.parse(localStorage.getItem(storageKey) || "{}") }; }
    catch { return defaults; }
  });

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  const save = (e) => {
    e.preventDefault();
    localStorage.setItem(storageKey, JSON.stringify(form));
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  return (
    <main className="content">
      <PageHeader eyebrow="ACCOUNT" title="Profile" subtitle="Manage your business information and account details." />
      <form className="profile-layout" onSubmit={save}>
        <section className="panel profile-main">
          <div className="profile-hero">
            <div className="avatar profile-avatar">{role === "wholesaler" ? "W" : "R"}</div>
            <div><h2>{form.name}</h2><p>{role}</p></div>
          </div>

          <div className="form-grid">
            <div className="field wide-field"><label>Business / Store name</label><div className="input-with-icon"><Store size={16}/><input value={form.name} onChange={(e) => update("name", e.target.value)} /></div></div>
            <div className="field"><label>Email</label><div className="input-with-icon"><Mail size={16}/><input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} /></div></div>
            <div className="field"><label>Phone</label><div className="input-with-icon"><Phone size={16}/><input value={form.phone} onChange={(e) => update("phone", e.target.value)} /></div></div>
            <div className="field"><label>City</label><div className="input-with-icon"><UserRound size={16}/><input value={form.city} onChange={(e) => update("city", e.target.value)} /></div></div>
            <div className="field wide-field"><label>Address</label><textarea className="textarea" value={form.address} onChange={(e) => update("address", e.target.value)} /></div>
          </div>

          <div className="profile-actions">
            {saved && <span className="saved-msg"><Check size={15}/> Saved successfully</span>}
            <button className="primary" type="submit"><Save size={16}/> Save changes</button>
          </div>
        </section>

        <aside className="panel profile-side">
          <ShieldCheck size={24}/>
          <h3>Account security</h3>
          <p>Your account security settings are ready to manage.</p>
          <button type="button" className="secondary full" onClick={() => alert("Password reset instructions have been sent to your registered email.")}>Change password</button>
        </aside>
      </form>
    </main>
  );
}
