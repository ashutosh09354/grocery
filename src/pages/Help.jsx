import React from "react";
import { Mail, Phone, Search } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Help() {
  return <main className="content"><PageHeader eyebrow="SUPPORT" title="Help & Support" subtitle="Find answers or contact the GrocerHub support team."/>
    <div className="help-grid">
      <div className="panel help-box"><Search size={22}/><h3>Help Center</h3><p>Search common questions about orders, payments, suppliers and returns.</p><button className="primary" onClick={() => alert("Help Center opened.")}>Search help</button></div>
      <div className="panel help-box"><Phone size={22}/><h3>Call Support</h3><p>Speak with the support team about your business account.</p><button className="secondary" onClick={() => window.location.href="tel:+911800123456"}>Call +91 1800 123 456</button></div>
      <div className="panel help-box"><Mail size={22}/><h3>Email Support</h3><p>Send your issue and our team will respond.</p><button className="secondary" onClick={() => window.location.href="mailto:support@grocerhub.in"}>Email support</button></div>
    </div>
  </main>;
}
