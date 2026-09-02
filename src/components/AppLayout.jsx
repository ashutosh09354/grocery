import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import Footer from "./Footer";

export default function AppLayout({ role, onLogout }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`app-shell role-${role}`} id="top">
      <Sidebar role={role} open={open} close={() => setOpen(false)} onLogout={onLogout}/>
      <div className="main-area">
        <Topbar role={role} onMenu={() => setOpen(true)}/>
        <Outlet/>
        <Footer/>
      </div>
    </div>
  );
}