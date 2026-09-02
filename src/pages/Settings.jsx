import React, { useState } from "react";
import { Bell, Lock, Save } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Settings() {
  const [saved,setSaved] = useState(false);
  return <main className="content"><PageHeader eyebrow="ACCOUNT" title="Settings" subtitle="Manage preferences for your GrocerHub account."/>
    <section className="panel settings-panel">
      <div className="settings-row"><div><b>Email notifications</b><small>Receive updates about orders and supplier messages.</small></div><input type="checkbox" defaultChecked/></div>
      <div className="settings-row"><div><b>Order alerts</b><small>Get notified when order status changes.</small></div><input type="checkbox" defaultChecked/></div>
      <div className="settings-row"><div><b>Security</b><small>Change password and account security preferences.</small></div><button className="secondary" onClick={() => alert("Password change form opened.")}><Lock size={14}/> Change password</button></div>
      <div className="settings-actions">{saved && <span>✓ Settings saved</span>}<button className="primary" onClick={() => {setSaved(true);setTimeout(()=>setSaved(false),1600)}}><Save size={14}/> Save settings</button></div>
    </section>
  </main>;
}
