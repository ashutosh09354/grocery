import React, { useEffect, useMemo, useState } from "react";
import { ArrowLeft, MessageCircle, Search, Send } from "lucide-react";
import PageHeader from "../components/PageHeader";

const initialConversations = [
  {id:"freshmart",supplier:"FreshMart Wholesale",preview:"Can you share the best price for 20 packs?",time:"10:24 AM",unread:2,messages:[["supplier","Hello! How can we help with your grocery order?","10:18 AM"],["user","Can you share the best price for 20 packs?","10:24 AM"]]},
  {id:"balaji",supplier:"Shree Balaji Distributors",preview:"Your quotation is ready.",time:"Yesterday",unread:0,messages:[["supplier","Your quotation is ready. Please check the updated rates.","Yesterday"]]},
  {id:"metro",supplier:"Metro Food Suppliers",preview:"Order dispatch update.",time:"Yesterday",unread:0,messages:[["supplier","Your order has been scheduled for dispatch.","Yesterday"]]}
];

export default function Messages() {
  const [conversations,setConversations] = useState(() => JSON.parse(localStorage.getItem("grocerhub-messages") || "null") || initialConversations);
  const [selectedId,setSelectedId] = useState("freshmart");
  const [text,setText] = useState("");
  const selected = conversations.find(item => item.id === selectedId) || conversations[0];

  useEffect(()=>localStorage.setItem("grocerhub-messages",JSON.stringify(conversations)),[conversations]);

  const send = e => {
    e.preventDefault();
    if (!text.trim()) return;
    setConversations(current => current.map(conversation => conversation.id === selected.id ? {
      ...conversation,
      preview:text.trim(), time:"Just now", messages:[...conversation.messages,["user",text.trim(),"Just now"]]
    } : conversation));
    setText("");
  };

  return <main className="content messages-page">
    <PageHeader eyebrow="COMMUNICATION" title="Messages" subtitle="Chat with suppliers and keep your conversations together."/>
    <section className="messages-layout panel">
      <aside className="conversation-list">
        <div className="message-search"><Search size={16}/><input placeholder="Search conversations"/></div>
        {conversations.map(conversation => <button className={`conversation-item ${selected.id===conversation.id?"selected":""}`} key={conversation.id} onClick={()=>setSelectedId(conversation.id)}>
          <span className="message-avatar"><MessageCircle size={16}/></span><span className="message-copy"><b>{conversation.supplier}</b><small>{conversation.preview}</small></span>{conversation.unread>0&&<em>{conversation.unread}</em>}
        </button>)}
      </aside>
      <section className="chat-pane">
        <header className="chat-header"><button className="icon-btn mobile-chat-back"><ArrowLeft size={17}/></button><div className="message-avatar"><MessageCircle size={17}/></div><div><b>{selected.supplier}</b><small>Supplier conversation</small></div></header>
        <div className="chat-messages">{selected.messages.map((message,index)=><div key={`${message[2]}-${index}`} className={`chat-bubble ${message[0]}`}>{message[1]}<small>{message[2]}</small></div>)}</div>
        <form className="chat-compose" onSubmit={send}><input value={text} onChange={e=>setText(e.target.value)} placeholder="Write a message..." /><button className="primary" type="submit"><Send size={16}/></button></form>
      </section>
    </section>
  </main>;
}