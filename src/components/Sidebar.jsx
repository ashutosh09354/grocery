import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Boxes, ChevronDown, CircleHelp, Home, Package, Settings, ShoppingCart, Store, UserCircle, Users, X, MessageCircle, Heart } from "lucide-react";

const categoryLabels = [
  "Foodgrains & Pulses","Beverages","Dairy & Bakery","Edible Oil & Ghee",
  "Spices & Masala","Dry Fruits & Nuts","Snacks & Namkeen","Personal Care",
  "Household & Cleaning","Packaging Materials"
];

export default function Sidebar({ role, open, close, onLogout }) {
  const location = useLocation();
  const retailerNav = [
    ["/dashboard","Home",Home],
    ["/marketplace","Categories",Boxes],
    ["/orders","My Orders",Package],
    ["/messages","Messages",MessageCircle],
    ["/saved-suppliers","Saved Suppliers",Heart],
    ["/cart","My Cart",ShoppingCart],
    ["/profile","Profile",UserCircle],
    ["/settings","Settings",Settings]
  ];
  const wholesalerNav = [
    ["/dashboard","Dashboard",Home],
    ["/products","Products",Package],
    ["/inventory","Inventory",Boxes],
    ["/orders","Orders",ShoppingCart],
    ["/retailers","Retailers",Users],
    ["/profile","Profile",UserCircle],
    ["/settings","Settings",Settings]
  ];
  const nav = role === "retailer" ? retailerNav : wholesalerNav;

  const linkIsActive = (path) => location.pathname === path;

  return (
    <>
      <div className={`mobile-overlay ${open ? "show" : ""}`} onClick={close}/>
      <aside className={`sidebar screenshot-sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-head screenshot-brand-row">
          <div className="logo-mark"><Store size={20}/></div>
          <Link to="/dashboard" className="brand-text" onClick={close}>Grocer<span>Hub</span></Link>
          <button className="icon-btn close-mobile" aria-label="Close menu" onClick={close}><X size={20}/></button>
        </div>

        <nav className="screenshot-nav">
          {nav.slice(0,2).map(([path,label,Icon], idx) => (
            <Link key={path} to={path} onClick={close} className={`nav-item ${linkIsActive(path) ? "active":""}`}>
              <Icon size={17}/><span>{label}</span>{idx === 1 && role === "retailer" && <ChevronDown size={13} className="nav-chevron"/>}
            </Link>
          ))}

          {role === "retailer" && (
            <div className="side-category-list">
              {categoryLabels.map(label => <Link to={`/marketplace?category=${encodeURIComponent(label)}`} key={label} onClick={close}>{label}</Link>)}
              <Link to="/marketplace" className="view-all-side" onClick={close}>View All Categories</Link>
            </div>
          )}

          <div className="side-divider"/>

          {nav.slice(role === "retailer" ? 2 : 2).map(([path,label,Icon]) => (
            <Link key={path} to={path} onClick={close} className={`nav-item ${linkIsActive(path) ? "active":""}`}>
              <Icon size={17}/><span>{label}</span>{label==="My Cart" && <em>2</em>}
            </Link>
          ))}

          <Link to="/help" onClick={close} className={`nav-item ${linkIsActive("/help") ? "active":""}`}>
            <CircleHelp size={17}/><span>Help & Support</span>
          </Link>
        </nav>

        <div className="sidebar-bottom screenshot-side-bottom">
          <div className="side-mini-trust"><span>✓</span><div><b>Verified Suppliers</b><small>100% Genuine</small></div></div>
          <div className="side-mini-trust"><span>▣</span><div><b>Secure Payments</b><small>100% Safe & Secure</small></div></div>
          <div className="side-mini-trust"><span>◔</span><div><b>24×7 Support</b><small>We are here to help</small></div></div>
          <Link className="sell-side" to="/sell-on-grocerhub" onClick={close}>Sell on GrocerHub</Link>
          <button className="logout" onClick={onLogout}>Sign out</button>
        </div>
      </aside>
    </>
  );
}