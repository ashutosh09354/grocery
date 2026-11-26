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
  disclaimer: ["Website Disclaimer","Important information about GrocerHub website content and listings.","Website content is provided for general informational purposes. Product listings and enquiries do not, by themselves, constitute confirmed orders or binding offers to supply products."],
  grievance: ["Contact & Grievance Redressal Policy","How GrocerHub handles support requests and complaints.","GrocerHub aims to provide an accessible process for handling account-related concerns, product enquiries, quotations, delivery issues, payment discrepancies, return requests, refund claims and privacy complaints."],
  faq: ["Frequently Asked Questions","Common marketplace questions.","Use Help & Support for order, payment, supplier and account questions, or contact the support team directly."],
};

const privacySections = [
  {
    title: "1. Introduction",
    paragraphs: [
      "GrocerHub is a grocery marketplace intended to facilitate business and retail enquiries, product discovery, quotations and related transactions.",
      "This Privacy Policy explains how we collect, use, store, share and protect information when you visit our website, register for an account, submit an enquiry, request a quotation or communicate with us."
    ]
  },
  {
    title: "2. Information We Collect",
    intro: "Depending on your use of the platform, we may collect:",
    list: [
      "Personal information: Name, email address, telephone number and contact preferences.",
      "Account information: Login credentials or securely stored authentication information, account identifiers and account activity.",
      "Business information: Business name, business address, business type, GSTIN or other registration information where required.",
      "Order and enquiry information: Product interests, requested quantities, quotations, purchase orders, delivery instructions and customer communications.",
      "Payment information: Payment status, transaction references, invoice information and payment confirmations. Full payment-card or banking credentials should be handled by authorized payment providers where applicable.",
      "Delivery information: Delivery address, recipient contact details, shipment status and delivery records.",
      "Technical information: IP address, browser type, device information, access logs, cookies and usage information where collected."
    ],
    closing: "Please provide only information that is reasonably necessary for your interaction with GrocerHub."
  },
  {
    title: "3. How We Use Information",
    intro: "We may use information to:",
    list: [
      "Create, manage and secure user accounts.",
      "Respond to product enquiries and prepare quotations.",
      "Facilitate communications between buyers and authorized sellers or suppliers, where applicable.",
      "Process accepted orders and coordinate payments, invoicing and delivery.",
      "Handle cancellations, returns, refunds and complaints.",
      "Improve platform functionality, security and customer experience.",
      "Prevent fraud, unauthorized access and misuse.",
      "Maintain business, accounting and tax records.",
      "Send relevant service notifications and, where permitted, marketing communications.",
      "Meet legal, regulatory and contractual obligations."
    ],
    ordered: true
  },
  {
    title: "4. Sharing of Information",
    paragraphs: [
      "We may share relevant information with authorized employees, sellers or suppliers involved in a transaction, logistics partners, payment service providers, website hosting providers, technology vendors, professional advisers and government authorities where legally required.",
      "For example, delivery information may be shared with the responsible delivery provider so that an accepted order can be fulfilled.",
      "We will seek to limit information sharing to what is reasonably necessary for the relevant purpose and applicable legal requirements.",
      "We do not sell personal information as a standalone commercial product."
    ]
  },
  {
    title: "5. Payments and Financial Information",
    paragraphs: [
      "Payments may be made through online or offline methods agreed for the relevant transaction.",
      "Online payment information may be processed by an authorized payment service provider.",
      "Offline payment records may be maintained for reconciliation, invoicing and accounting.",
      "GrocerHub's role in collecting, processing or holding payment funds will depend on the actual payment arrangement and applicable agreements."
    ]
  },
  {
    title: "6. Data Security",
    paragraphs: [
      "We take reasonable measures to protect information against unauthorized access, loss, alteration, disclosure or misuse.",
      "However, no website, electronic transmission or storage system can be guaranteed to be completely secure.",
      "Users should keep their account credentials confidential and promptly report suspected unauthorized access."
    ]
  },
  {
    title: "7. Data Retention",
    paragraphs: [
      "Information may be retained for as long as reasonably necessary for account management, order fulfilment, business operations, accounting, taxation, dispute resolution, fraud prevention and legal compliance.",
      "When information is no longer required, we will take appropriate steps to delete, anonymize or otherwise handle it in accordance with applicable law."
    ]
  },
  {
    title: "8. Privacy Requests",
    paragraphs: [
      "Subject to applicable law, users may request access to or correction of their personal information, request deletion where legally available, withdraw consent where processing relies on consent, or raise a privacy complaint.",
      "We may request identity verification before acting on a request. Certain records may need to be retained to meet legal obligations or resolve disputes."
    ]
  },
  {
    title: "9. Cookies and Analytics",
    paragraphs: [
      "GrocerHub may use cookies and similar technologies for essential functionality, security, preferences and analytics, depending on the tools implemented on the website.",
      "Please refer to our Cookie Policy for further details."
    ]
  },
  {
    title: "10. Third-Party Services",
    paragraphs: [
      "Third-party payment providers, logistics partners and external websites may have their own privacy policies and terms. Their handling of information is subject to the relevant arrangements and applicable law."
    ]
  },
  {
    title: "11. Changes to This Policy",
    paragraphs: [
      "We may update this policy from time to time. Changes will be published on this page with a revised effective date."
    ]
  },
  {
    title: "12. Contact Information",
    paragraphs: ["For privacy-related questions or requests:", "Support Email:"]
  }
];

const termsSections = [
  { title: "1. Introduction", paragraphs: ["These Terms & Conditions govern access to and use of GrocerHub, available at our website GrocerHub supports grocery product discovery, buyer enquiries, quotations and related business or retail transactions. Purchases are subject to the applicable quotation, order confirmation and commercial terms."] },
  { title: "2. Acceptance of Terms", paragraphs: ["By accessing the platform, registering an account or submitting an enquiry, you agree to these Terms & Conditions, subject to applicable law.", "Additional terms may apply to a specific quotation, purchase order, payment arrangement or supply agreement. Those terms should be reviewed before a transaction is accepted."] },
  { title: "3. Platform Use and Eligibility", paragraphs: ["Users must provide accurate information and use the platform lawfully.", "Business users must ensure they are authorized to act on behalf of the relevant business.", "Any age or eligibility requirements applicable to consumer accounts or particular products must be followed.", "GrocerHub may request verification information where reasonably necessary for account security, transaction processing or legal compliance."] },
  { title: "4. Accounts and Security", paragraphs: ["Users are responsible for keeping their login credentials confidential and for activities conducted through their accounts, subject to applicable law.", "Users must notify us promptly if they suspect unauthorized access.", "We may restrict or suspend access where reasonably necessary to investigate suspected fraud, security threats, unlawful activity or material violations of these terms."] },
  { title: "5. Product Listings and Information", paragraphs: ["Product descriptions, photographs, prices, stock availability, packaging and specifications may be provided or updated by GrocerHub or relevant suppliers.", "We make reasonable efforts to maintain accurate information but do not guarantee that all listing information is always current or error-free.", "Customers should verify important product details, quantities, applicable taxes, minimum order requirements and delivery conditions before accepting a quotation or order."] },
  { title: "6. Enquiries and Quotations", paragraphs: ["Submitting an enquiry does not automatically create a purchase contract.", "Quotations may specify product quantities, unit prices, applicable taxes, shipping charges, payment terms, quotation validity and estimated delivery dates.", "A quotation is subject to its stated validity and conditions. A transaction becomes confirmed through the applicable authorized acceptance process communicated to the customer.", "Any material changes to a confirmed transaction must be agreed through an authorized written communication."] },
  { title: "7. Pricing, Taxes and Payment", paragraphs: ["Payments may be made online or offline according to the accepted quotation or order confirmation.", "The applicable transaction documents will specify prices, taxes, shipping charges, payment deadlines and any agreed credit terms.", "Users must not submit false payment confirmations or use unauthorized payment methods.", "A quotation, payment instruction or account statement should be verified through an authorized communication channel if its authenticity is in doubt."] },
  { title: "8. Orders, Cancellation and Returns", paragraphs: ["Orders, cancellations, returns, replacements and refunds are governed by the applicable transaction documents and the policies published on GrocerHub.", "Any claim will be reviewed in accordance with the relevant circumstances and applicable law.", "Nothing in these terms removes mandatory consumer rights or other legal protections."] },
  { title: "9. Delivery", paragraphs: ["Delivery may be coordinated by GrocerHub, a third-party logistics provider or another authorized party specified in the transaction documents.", "Delivery arrangements, charges and estimated timelines will be communicated through the applicable quotation or order confirmation."] },
  { title: "10. User Responsibilities", intro: "Users must not:", list: ["Submit false, misleading or fraudulent information.", "Use the platform for unlawful purposes.", "Attempt unauthorized access to accounts, systems or data.", "Interfere with platform security or operation.", "Upload malicious software or harmful content.", "Misuse another person's personal information.", "Copy or commercially exploit platform content without authorization, except as permitted by law."] },
  { title: "11. Intellectual Property", paragraphs: ["Website content, platform design, branding, text, graphics and software are owned by or lawfully used by the relevant rights holders.", "No intellectual property licence is granted merely by accessing GrocerHub. Third-party trademarks and product brands remain the property of their respective owners."] },
  { title: "12. Third-Party Providers", paragraphs: ["Payments, delivery and other services may be supported by third-party providers.", "Their involvement will be governed by the applicable arrangements. GrocerHub's responsibilities will depend on its actual role in the transaction and applicable law."] },
  { title: "13. Limitation of Liability", paragraphs: ["To the extent permitted by law, GrocerHub is not responsible for indirect losses arising solely from temporary platform unavailability or reliance on unconfirmed listing information.", "Nothing in these terms excludes or limits liability, statutory remedies or consumer rights that cannot lawfully be excluded or limited."] },
  { title: "14. Suspension and Termination", paragraphs: ["We may suspend or terminate access where reasonably necessary due to suspected fraud, unlawful activity, security risks or material violations of these terms, subject to applicable law and any relevant contractual obligations."] },
  { title: "15. Governing Law and Disputes", paragraphs: ["These terms are governed by the laws of India.", "Disputes will be handled by competent courts in accordance with applicable law and any valid dispute-resolution arrangement agreed for the relevant transaction."] },
  { title: "16. Contact Information", paragraphs: ["Email:"] }
];

const shippingSections = [
  { title: "1. Introduction", paragraphs: ["This Shipping & Delivery Policy explains how GrocerHub handles delivery arrangements for grocery products ordered through its enquiry and quotation process.", "Deliveries may be coordinated by GrocerHub, third-party logistics providers or authorized suppliers, depending on the transaction."] },
  { title: "2. Order Confirmation", paragraphs: ["An enquiry or quotation request is not a confirmed order.", "Delivery arrangements are finalized after the quotation or purchase order has been accepted through the applicable authorized process and any required payment, documentation or credit formalities have been completed."] },
  { title: "3. Delivery Locations", paragraphs: ["Delivery is subject to serviceability, product availability, quantity, transport arrangements and applicable legal restrictions.", "Customers must provide accurate delivery addresses, recipient names, telephone numbers and other necessary delivery instructions.", "The accepted quotation or order confirmation will specify the applicable delivery location."] },
  { title: "4. Shipping Charges", paragraphs: ["Shipping, freight, handling, loading, unloading and other applicable delivery charges will be communicated in the quotation or order confirmation.", "The customer will be responsible for the charges allocated to them in the accepted transaction documents.", "Any material change to an agreed charge must be handled in accordance with the accepted agreement and applicable law."] },
  { title: "5. Estimated Delivery Timelines", paragraphs: ["Estimated dispatch and delivery timelines will be communicated during quotation or order confirmation.", "Actual timelines may depend on stock availability, order quantity, supplier schedules, distance, transportation availability, weather, public holidays and other operational circumstances.", "Unless expressly agreed in writing, delivery estimates are not guaranteed deadlines.", "We will make reasonable efforts to communicate material delays affecting confirmed orders."] },
  { title: "6. Delivery Partners", paragraphs: ["GrocerHub may coordinate delivery through its own arrangements, third-party logistics providers or authorized suppliers.", "Where third parties are involved, relevant delivery information may be shared as reasonably necessary to fulfil the order.", "The applicable order documents will identify any specific delivery arrangements or responsibilities where required."] },
  { title: "7. Inspection at Delivery", paragraphs: ["Customers should inspect deliveries upon receipt where reasonably possible.", "Visible damage, leakage, missing items, incorrect products or discrepancies should be recorded on the delivery receipt, where possible, and reported promptly.", "Customers should retain the invoice, packaging, photographs and relevant batch or lot information to support any claim.", "Acknowledging receipt does not automatically waive rights concerning concealed defects, product safety or other claims protected by law."] },
  { title: "8. Perishable and Temperature-Sensitive Products", paragraphs: ["Where grocery products require special storage or temperature control, the relevant handling requirements should be confirmed before order acceptance.", "Customers must store products after delivery in accordance with applicable labels, manufacturer instructions and food-safety requirements."] },
  { title: "9. Failed or Delayed Delivery", paragraphs: ["Delivery may be unsuccessful or delayed because of incorrect addresses, unavailable recipients, restricted access, supplier delays or transport disruptions.", "We will coordinate with the relevant parties to determine appropriate next steps.", "Any additional delivery, storage or re-delivery charges must be handled in accordance with the accepted agreement and applicable law."] },
  { title: "10. Missing or Damaged Products", paragraphs: ["Claims involving missing items, transit damage, incorrect quantities or product-quality issues will be reviewed under the applicable order documents and Return & Refund Policy."] },
  { title: "11. Contact Information", paragraphs: ["For delivery-related questions, contact:", "Email:", "All delivery arrangements are subject to the confirmed transaction terms and applicable law."] }
];

const returnsSections = [
  { title: "1. Introduction", paragraphs: ["GrocerHub supports grocery product enquiries, quotations and related transactions. Return, replacement and refund requests are reviewed on a case-by-case basis.", "The outcome depends on the product, its condition, the reason for the claim, the applicable order documents and applicable law."] },
  { title: "2. Eligible Reasons for a Claim", intro: "Customers may contact us regarding products that are:", list: ["Damaged during transportation.", "Incorrect or different from the confirmed order.", "Missing or supplied in a quantity inconsistent with the order.", "Defective, leaking or visibly tampered with at delivery.", "Expired at delivery or inconsistent with an expressly agreed shelf-life requirement.", "Suspected of being contaminated or unsafe.", "Otherwise materially inconsistent with the agreed product specifications."], closing: "This list does not limit mandatory rights available under applicable law." },
  { title: "3. Reporting a Problem", paragraphs: ["Customers should report a problem promptly after delivery or discovery.", "Please provide:"], list: ["Customer or business name and contact details.", "Order number, purchase order or invoice number.", "Product name and quantity affected.", "Batch or lot number and expiry or best-before date, where available.", "Photographs or other supporting evidence.", "A description of the problem and the requested resolution."], ordered: true, closing: "For concealed defects or product-safety concerns, notify us as soon as reasonably possible after discovery." },
  { title: "4. Assessment of Claims", paragraphs: ["We may request additional information, inspect the affected products or coordinate with the supplier or delivery provider.", "Customers should retain the products and packaging until they receive instructions, unless keeping them would create a health or safety risk.", "Submitting a claim does not automatically guarantee a return, replacement or refund."] },
  { title: "5. Possible Resolutions", intro: "Depending on the circumstances and applicable agreement, an approved claim may be resolved through:", list: ["Replacement of affected products.", "Collection or return of affected goods.", "Credit adjustment against an eligible transaction.", "Refund of an eligible amount.", "Another mutually agreed lawful resolution."], closing: "The proposed resolution will be communicated to the customer." },
  { title: "6. Return Authorization", paragraphs: ["Customers should contact GrocerHub before returning products and follow the instructions provided.", "The applicable transaction terms or case-specific instructions will determine who arranges and bears the return transportation cost, subject to applicable law.", "Products should not be sent to an unconfirmed return address."] },
  { title: "7. Perishable and Food-Safety Products", paragraphs: ["Customers should report suspected contamination, spoilage, tampering or unsafe products immediately.", "Where a product may be unsafe, stop using or distributing the affected batch. Preserve batch information and packaging where possible, provided this does not create a safety risk.", "We will review the matter and coordinate appropriate action with the relevant supplier or authority where required."] },
  { title: "8. Situations Requiring Additional Review", paragraphs: ["Claims may require additional assessment where products have been improperly stored, handled or altered after delivery, or where the reported issue cannot be verified.", "Opened, consumed, resold or redistributed products may require additional review due to food-safety and traceability considerations.", "No blanket exclusion will override a remedy required by applicable law."] },
  { title: "9. Refund Processing", paragraphs: ["Where a refund is approved, the eligible amount will be determined after reviewing the claim, affected quantity, payment records and relevant commercial terms.", "Refunds will be made through the original payment method where practicable or another mutually agreed lawful method.", "The expected processing timeline will be communicated after approval. The time required for the amount to appear in an account may depend on the relevant bank or payment service provider."] },
  { title: "10. Online and Offline Payments", paragraphs: ["For online payments, refund handling may involve the relevant payment service provider.", "For offline payments, the refund method will be confirmed with the customer and processed in accordance with the accepted transaction terms and applicable law.", "Customers may be asked to provide reasonable information necessary to verify the original payment."] },
  { title: "11. Contact Information", paragraphs: ["Email:", "All claims will be assessed in good faith, subject to the applicable agreement and law."] }
];

const disclaimerSections = [
  { title: "1. General Information", paragraphs: ["The GrocerHub website provides information about grocery products, product discovery, enquiries, quotations and related transactions.", "Website content is provided for general informational purposes. Product listings and enquiries do not, by themselves, constitute confirmed orders or binding offers to supply products."] },
  { title: "2. Product Listings and Accuracy", paragraphs: ["Product information may include descriptions, photographs, specifications, prices, quantities, availability and supplier information.", "We make reasonable efforts to maintain accurate information, but listings may contain errors or may change as information is updated.", "Customers should verify material product details, quantities, pricing, taxes, minimum order requirements and delivery arrangements before accepting a quotation or order."] },
  { title: "3. Grocery Quality and Safety", paragraphs: ["Customers should review product packaging, ingredients, allergen declarations, storage instructions, batch information and expiry or best-before dates where applicable.", "Products must be stored, handled, transported and used in accordance with the relevant labels, manufacturer instructions and applicable food-safety requirements.", "Nothing on this website replaces mandatory food-safety information, product labelling or legally required documentation."] },
  { title: "4. Pricing and Availability", paragraphs: ["Prices, stock availability, discounts and delivery estimates may change before order confirmation.", "The accepted quotation and order documents govern the relevant transaction, subject to applicable law."] },
  { title: "5. Third-Party Suppliers and Delivery Providers", paragraphs: ["GrocerHub may coordinate with third-party suppliers, sellers, logistics providers or other service providers.", "Their involvement may vary by transaction. Where required, the applicable transaction documents will identify the relevant parties and responsibilities.", "References to third-party brands or suppliers do not automatically imply endorsement, exclusivity or authorization."] },
  { title: "6. External Websites", paragraphs: ["The website may contain links to external websites or services.", "GrocerHub does not control all external content, security practices or privacy policies. Users should review the relevant third-party terms before using those services."] },
  { title: "7. Website Availability", paragraphs: ["We make reasonable efforts to maintain platform availability and security, but cannot guarantee uninterrupted access or that every listing or page will always be error-free.", "We may update or modify website content and functionality as necessary."] },
  { title: "8. Limitation of Liability", paragraphs: ["To the extent permitted by law, GrocerHub is not liable for losses arising solely from reliance on general website information that has not been confirmed in the applicable transaction documents.", "Nothing in this disclaimer excludes liability, statutory rights or remedies that cannot lawfully be excluded or limited."] },
  { title: "9. Contact Information", paragraphs: ["Email:", "For important product or transaction questions, please contact GrocerHub before accepting a quotation or order."] }
];

const grievanceSections = [
  { title: "1. Purpose", paragraphs: ["GrocerHub aims to provide an accessible process for handling account-related concerns, product enquiries, quotations, delivery issues, payment discrepancies, return requests, refund claims and privacy complaints."] },
  { title: "2. Official Contact Details", paragraphs: ["Grievance Email:", "All placeholders must be replaced with valid contact details before publication."] },
  { title: "3. Submitting a Complaint", intro: "Users may contact us using the official support or grievance contact details. Please include, where relevant:", list: ["Your name and contact details.", "Your account identifier or registered email address.", "Order, quotation, invoice or transaction reference.", "Product description and affected quantity.", "A clear explanation of the issue.", "Supporting documents, screenshots or photographs where appropriate."], closing: "Please do not include passwords, full payment-card credentials or unnecessary sensitive personal information." },
  { title: "4. Acknowledgement and Resolution", paragraphs: ["GrocerHub will review complaints and determine the appropriate next steps based on the issue, supporting information and applicable legal requirements.", "We aim to acknowledge complaints within two business days and provide a substantive response within seven business days where reasonably possible. These are proposed service targets, not guaranteed statutory deadlines.", "Complex matters involving payment providers, suppliers, delivery partners, investigations or product-safety assessments may require additional time. Where reasonably practicable, we will communicate the status and expected next steps.", "Any mandatory legal response or resolution deadline will take precedence."] },
  { title: "5. Order, Delivery and Product Complaints", paragraphs: ["Complaints relating to incorrect products, damaged goods, shortages, delayed deliveries, payment discrepancies or refunds will be reviewed under the applicable order documents and relevant GrocerHub policies.", "Please provide the relevant transaction reference and supporting evidence to assist the review."] },
  { title: "6. Privacy Complaints", paragraphs: ["For concerns about personal information, account information, data correction, deletion or other privacy matters, contact [CONTACT EMAIL].", "We may request reasonable identity verification before acting on a privacy request."] },
  { title: "7. Escalation", paragraphs: ["If a concern remains unresolved, you may request escalation to the designated grievance contact.", "Grievance Email:", "Where applicable, users may also access statutory complaint mechanisms or other remedies available under Indian law."] },
  { title: "8. No Waiver of Legal Rights", paragraphs: ["This policy does not limit mandatory consumer rights, privacy rights or other remedies available under applicable law."] },
  { title: "9. Policy Updates", paragraphs: ["We may update this policy to reflect changes in our contact information, complaint-handling process or legal obligations. The latest version will be published on this page."] }
];

export default function InfoPage({type}) {
  const content=pages[type] || pages.about;
  const legalSections = type === "privacy" ? privacySections : type === "terms" ? termsSections : type === "shipping" ? shippingSections : type === "returns" ? returnsSections : type === "disclaimer" ? disclaimerSections : grievanceSections;
  return (
    <main className="content info-page">
      <PageHeader eyebrow="GROCERHUB" title={content[0]} subtitle={content[1]}/>
      <section className="panel info-panel">
        {(type === "privacy" || type === "terms" || type === "shipping" || type === "returns" || type === "disclaimer" || type === "grievance") ? (
          <article className={`privacy-policy ${type}-policy`}>
            <div className="privacy-meta">
              <span>{type === "returns" ? "Effective Date: 09 October,2026" : type === "disclaimer" ? "Effective Date: 12 October 2026" : type === "grievance" ? "Effective Date: 12 October,2026" : type === "privacy" ? "Effective Date: 9 October 2026" : "Effective Date: 09 October 2026"}</span>
              <span>{type === "terms" ? "Last Updated: 13 November 2026" : type === "returns" ? "Last Updated: 12 October,2026" : type === "disclaimer" ? "Last Updated: 16 October 2026" : type === "grievance" ? "Last Updated: 14 October,2026" : "Last Updated: 13 October 2026"}</span>
            </div>
            {legalSections.map(section => (
              <section className="privacy-section" key={section.title}>
                <h2>{section.title}</h2>
                {section.intro && <p>{section.intro}</p>}
                {section.list && <ol className={section.ordered ? "privacy-list ordered" : "privacy-list"}>{section.list.map(item => <li key={item}>{item}</li>)}</ol>}
                {section.paragraphs?.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                {section.closing && <p>{section.closing}</p>}
              </section>
            ))}
          </article>
        ) : (
          <>
            <p className="info-lead">{content[2]}</p>
            {type === "contact" && <div className="contact-info-grid"><div><Phone size={20}/><b>Phone</b><span>+91 1800 123 456</span></div><div><Mail size={20}/><b>Email</b><span>support@grocerhub.in</span></div><div><MapPin size={20}/><b>Office</b><span>Delhi, India</span></div></div>}
            {type === "faq" && <div className="faq-list">{["How do I order?","How do I contact a supplier?","How do I track an order?","How do I save a supplier?"].map(q => <details key={q}><summary>{q}</summary><p>Open the marketplace, choose a product or supplier, then use the available cart, messaging and order controls.</p></details>)}</div>}
            {type !== "contact" && type !== "faq" && <div className="info-points"><p>{content[2]}</p><p><ShieldCheck size={16}/> For questions relating to a specific order or supplier, use Help & Support.</p></div>}
          </>
        )}
        <Link className="primary" to="/dashboard">Back to marketplace</Link>
      </section>
    </main>
  );
}
