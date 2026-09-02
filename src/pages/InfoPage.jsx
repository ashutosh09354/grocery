import React from "react";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import PageHeader from "../components/PageHeader";

const pages = {
  about: ["About Us","GrocerHub connects retail businesses with wholesale grocery suppliers.","Our marketplace brings product discovery, supplier information, enquiry and ordering into one buyer experience."],
  contact: ["Contact Us","Talk to the GrocerHub team.","Phone: +91 1800 123 456\nEmail: support@grocerhub.in\nAddress: Delhi, India"],
  privacy: ["Privacy Policy","How GrocerHub handles account and marketplace information.","We use account, order and communication information to provide marketplace features and improve the user experience. Do not submit sensitive information through forms unless it is required for the service."],
  terms: ["Terms & Conditions","Rules for using the GrocerHub marketplace.","Use accurate business information, review product and supplier information before ordering, and follow applicable marketplace and payment terms."],
  returns: ["Refund & Cancellation Policy","Order cancellation and refund information.","Cancellation and refund eligibility can depend on the order stage, product, supplier policy and payment method. Contact support for order-specific assistance."],
  shipping: ["Shipping & Delivery","Wholesale delivery information.","Delivery timelines depend on supplier, destination, stock and order size. The confirmed order should contain the applicable delivery information."],
  faq: ["Frequently Asked Questions","Common marketplace questions.","Use Help & Support for order, payment, supplier and account questions, or contact the support team directly."],
};

export default function InfoPage({type}) {
  const content=pages[type] || pages.about;
  return <main className="content info-page"><PageHeader eyebrow="GROCERHUB" title={content[0]} subtitle={content[1]}/><section className="panel info-panel"><p className="info-lead">{content[2]}</p>{type==="contact"&&<div className="contact-info-grid"><div><Phone size={20}/><b>Phone</b><span>+91 1800 123 456</span></div><div><Mail size={20}/><b>Email</b><span>support@grocerhub.in</span></div><div><MapPin size={20}/><b>Office</b><span>Delhi, India</span></div></div>}{type==="privacy"&&<div className="info-points"><p>Account details are stored in frontend state/local storage in this frontend implementation.</p><p>Payment information is collected only for the checkout interface and is not sent to a payment gateway from this frontend.</p></div>}{type==="faq"&&<div className="faq-list">{["How do I order?","How do I contact a supplier?","How do I track an order?","How do I save a supplier?"].map(q=><details key={q}><summary>{q}</summary><p>Open the marketplace, choose a product or supplier, then use the available cart, messaging and order controls.</p></details>)}</div>}{type!=="contact"&&type!=="faq"&&<div className="info-points"><p>{content[2]}</p><p><ShieldCheck size={16}/> For questions relating to a specific order or supplier, use Help & Support.</p></div>}<Link className="primary" to="/dashboard">Back to marketplace</Link></section></main>;
}