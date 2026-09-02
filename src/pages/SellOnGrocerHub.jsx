import React, { useState } from "react";
import { ArrowRight, BadgeCheck, Boxes, CheckCircle2, ClipboardList, Package, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

export default function SellOnGrocerHub() {
  const [submitted,setSubmitted] = useState(false);
  const [form,setForm] = useState({business:"",contact:"",phone:"",category:"Grocery"});

  return <main className="content sell-page">
    <PageHeader eyebrow="GROW YOUR BUSINESS" title="Sell on GrocerHub" subtitle="Reach retail buyers looking for reliable wholesale suppliers."/>
    <section className="sell-hero panel"><div><div className="eyebrow">BECOME A SUPPLIER</div><h1>List your products and grow wholesale sales.</h1><p>Build your supplier profile, publish your catalog, receive buyer enquiries and manage orders from one place.</p><Link className="primary" to="#supplier-form">Get Started <ArrowRight size={16}/></Link></div><div className="sell-hero-icons"><Boxes/><Truck/><Package/></div></section>
    <div className="benefits-grid">{[
      [BadgeCheck,"Reach retail buyers","Show your catalog to businesses searching for grocery products."],
      [Package,"List your products","Add pricing, MOQ, stock and product images."],
      [ClipboardList,"Manage enquiries","Respond to product enquiries and buyer messages."],
      [ShieldCheck,"Build trust","Keep business information, policies and contact details clear."]
    ].map(([Icon,title,text])=><div className="panel benefit-card" key={title}><Icon size={23}/><h3>{title}</h3><p>{text}</p></div>)}</div>
    <section className="panel sell-process"><h2>How selling works</h2><div className="process-grid">{["Create supplier profile","List products & pricing","Receive buyer enquiries","Confirm orders & deliver"].map((item,i)=><div key={item}><span>{i+1}</span><b>{item}</b></div>)}</div></section>
    <section id="supplier-form" className="panel supplier-form-card">
      {submitted ? <div className="payment-success compact-success"><div className="success-icon"><CheckCircle2 size={35}/></div><h2>Supplier request received</h2><p>Your supplier onboarding request has been saved. Our team can contact you using the details provided.</p><Link className="primary" to="/dashboard">Back to dashboard</Link></div> :
      <form onSubmit={e=>{e.preventDefault();if(!form.business||!form.contact||!form.phone)return;setSubmitted(true)}}><h2>Get started</h2><div className="form-grid"><div className="field"><label>Business name</label><input className="input" value={form.business} onChange={e=>setForm({...form,business:e.target.value})} required/></div><div className="field"><label>Contact person</label><input className="input" value={form.contact} onChange={e=>setForm({...form,contact:e.target.value})} required/></div><div className="field"><label>Phone</label><input className="input" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} required/></div><div className="field"><label>Primary category</label><select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}><option>Grocery</option><option>Beverages</option><option>Snacks</option><option>Dairy</option><option>Cooking Oil</option><option>Personal Care</option><option>Household & Cleaning</option></select></div></div><button className="primary" type="submit">Become a Supplier <ArrowRight size={16}/></button></form>}
    </section>
  </main>;
}