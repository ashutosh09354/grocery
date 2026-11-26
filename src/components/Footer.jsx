import React, { useState } from "react";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  const [email,setEmail]=useState("");
  const [subscribed,setSubscribed]=useState(false);
  return <footer className="site-footer">
    <div className="footer-main">
      <div className="footer-brand"><div className="footer-logo">Grocer<span>Hub</span></div><p>India's B2B grocery marketplace connecting retailers with wholesale suppliers.</p><div className="footer-contact"><Phone size={13}/> +91 1800 123 456</div><div className="footer-contact"><Mail size={13}/> support@grocerhub.in</div><div className="footer-contact"><MapPin size={13}/> Delhi, India</div><div className="socials"><a href="https://www.facebook.com" target="_blank" rel="noreferrer"><Facebook size={14}/></a><a href="https://www.instagram.com" target="_blank" rel="noreferrer"><Instagram size={14}/></a><a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><Linkedin size={14}/></a></div></div>
      <div className="footer-col"><h4>Company</h4><Link to="/about">About Us</Link><Link to="/sell-on-grocerhub">Become a Supplier</Link><Link to="/contact">Contact Us</Link></div>
      <div className="footer-col"><h4>For Buyers</h4><Link to="/marketplace">How to Buy</Link><Link to="/marketplace">Find Suppliers</Link><Link to="/orders">My Orders</Link><Link to="/help">Help Center</Link></div>
      <div className="footer-col"><h4>Policies</h4><Link to="/terms">Terms & Conditions</Link><Link to="/privacy">Privacy Policy</Link><Link to="/returns">Refund & Cancellation Policy</Link><Link to="/shipping">Shipping & Delivery</Link><Link to="/disclaimer">Website Disclaimer</Link><Link to="/grievance">Contact & Grievance Policy</Link><Link to="/faq">FAQ</Link></div>
      <div className="footer-newsletter"><h4>Get updates & offers</h4><p>Subscribe for new products and wholesale offers.</p><form className="newsletter-box" onSubmit={e=>{e.preventDefault();if(email.trim())setSubscribed(true)}}><input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email" type="email" required/><button>{subscribed ? "Subscribed":"Subscribe"}</button></form>{subscribed&&<small className="newsletter-success">Subscription saved.</small>}</div>
    </div>
    <div className="footer-bottom"><span>© 2026 GrocerHub. All rights reserved.</span><span><Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link> · <Link to="/help">Support</Link></span></div>
  </footer>;
}
