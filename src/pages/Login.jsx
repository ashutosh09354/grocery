import React, { useState } from "react";
import { ArrowRight, Boxes, CheckCircle2, Eye, EyeOff, Headphones, LockKeyhole, Mail, ShoppingBag, Store, Truck, Users } from "lucide-react";
import { Link } from "react-router-dom";

export default function Login({ onRoleChange }) {
  const [selected, setSelected] = useState("wholesaler");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="login-page">
      <div className="login-showcase">
        <div className="login-brand"><div className="logo-mark"><Store size={24} /></div><span>Grocer<span>Hub</span></span></div>
        <span className="login-tagline"><CheckCircle2 size={14}/> Powering Businesses. Delivering Value.</span>
        <h1>India's Trusted B2B<br/><strong>Grocery Marketplace</strong></h1>
        <p className="login-intro">Buy quality groceries in bulk from verified suppliers at the best wholesale prices.</p>
        <div className="login-benefits">
          <div><Users size={20}/><span><b>Verified Suppliers</b><small>Trusted & verified sellers across India</small></span></div>
          <div><Truck size={20}/><span><b>Pan India Delivery</b><small>Fast & reliable delivery to your doorstep</small></span></div>
          <div><span className="benefit-symbol">₹</span><span><b>Best Wholesale Prices</b><small>Save more on bulk orders</small></span></div>
          <div><Headphones size={20}/><span><b>24/7 Customer Support</b><small>We're here to help your business grow</small></span></div>
        </div>
        <img className="login-grocery-image" src="/images/grocery-hero-banner.png" alt="Fresh grocery products" />
      </div>

      <div className="login-card">
        <div className="login-user-icon"><Users size={25}/></div>
        <h1>Welcome Back!</h1>
        <p className="muted">Choose your account type to continue</p>
        <div className="role-grid">
          <button className={`role ${selected === "wholesaler" ? "active" : ""}`} onClick={() => setSelected("wholesaler")}>
            <Boxes size={22}/><b>Wholesaler</b><span>Manage products<br/>& orders</span>
            {selected === "wholesaler" && <CheckCircle2 className="role-check" size={20}/>}
          </button>
          <button className={`role ${selected === "retailer" ? "active" : ""}`} onClick={() => setSelected("retailer")}>
            <ShoppingBag size={22}/><b>Retailer</b><span>Buy products<br/>in bulk</span>
          </button>
        </div>
        <div className="login-divider"><span>OR</span></div>
        <label>Email address</label>
        <div className="login-input-wrap"><Mail size={16}/><input className="input" placeholder="you@example.com" /></div>
        <label>Password</label>
        <div className="login-input-wrap"><LockKeyhole size={16}/><input className="input" type={showPassword ? "text" : "password"} placeholder="••••••••••" /><button type="button" onClick={() => setShowPassword(value => !value)}>{showPassword ? <EyeOff size={16}/> : <Eye size={16}/>}</button></div>
        <div className="login-options"><label><input type="checkbox" defaultChecked/> Remember me</label><a href="#forgot">Forgot password?</a></div>
        <button className="primary full" onClick={() => onRoleChange(selected)}>Continue to Dashboard <ArrowRight size={17}/></button>
        <div className="login-secure"><LockKeyhole size={14}/> Secure & Encrypted Connection</div>
        <p className="login-support">New to GrocerHub? <a href="#support">Contact our support team</a></p>
      </div>
      <div className="login-footer">
        <span>© 2026 GrocerHub. All rights reserved.</span>
        <span><Link to="/privacy">Privacy Policy</Link>　|　<Link to="/terms">Terms &amp; Conditions</Link>　|　<Link to="/contact">Help &amp; Support</Link></span>
      </div>
    </div>
  );
}
