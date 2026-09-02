import React, { useMemo, useState } from "react";
import { Check, Edit3, ImagePlus, MoreHorizontal, Plus, Search, Trash2, X } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import { StockStatus } from "../../components/StatusBadge";
import { categories, products as seedProducts } from "../../data/products";

export default function Products() {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem("grocerhub-wholesaler-products") || "null") || seedProducts);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [menuId, setMenuId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);

  const filtered = useMemo(
    () => items.filter((item) =>
      (category === "All" || item.category === category) &&
      item.name.toLowerCase().includes(query.toLowerCase())
    ),
    [items, query, category]
  );

  const persist = (next) => { setItems(next); localStorage.setItem("grocerhub-wholesaler-products", JSON.stringify(next)); };

  const saveProduct = (product) => {
    if (editing) {
      persist(items.map(item => item.id === editing.id ? { ...product, id: editing.id } : item));
    } else {
      persist([...items, { ...product, id: Date.now() }]);
    }
    setEditing(null);
    setShowForm(false);
  };

  const deleteProduct = (id) => {
    persist(items.filter(item => item.id !== id));
    setMenuId(null);
  };

  return (
    <main className="content">
      <PageHeader
        eyebrow="CATALOG"
        title="Products"
        subtitle="Manage your wholesale product catalog."
        action={<button className="primary" onClick={() => { setEditing(null); setShowForm(true); }}><Plus size={17}/> Add product</button>}
      />

      <section className="panel">
        <div className="toolbar toolbar-wrap">
          <div className="table-search"><Search size={17}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..."/></div>
          <div className="category-pills compact-pills">
            {categories.map(item => <button key={item} className={`pill ${category === item ? "active" : ""}`} onClick={() => setCategory(item)}>{item}</button>)}
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead><tr><th>PRODUCT</th><th>CATEGORY</th><th>PACK</th><th>PRICE</th><th>STOCK</th><th>STATUS</th><th></th></tr></thead>
            <tbody>
              {filtered.map(product => (
                <tr key={product.id}>
                  <td>
                    <div className="product-name">
                      <div className="product-emoji image-thumb">
                        {product.image ? <img src={product.image} alt="" /> : product.emoji}
                      </div>
                      <b>{product.name}</b>
                    </div>
                  </td>
                  <td>{product.category}</td><td>{product.pack}</td><td>₹{product.price}</td><td>{product.stock}</td>
                  <td><StockStatus stock={product.stock}/></td>
                  <td className="menu-cell">
                    <button className="icon-btn" onClick={() => setMenuId(menuId === product.id ? null : product.id)}><MoreHorizontal size={18}/></button>
                    {menuId === product.id && (
                      <div className="action-menu">
                        <button onClick={() => { setEditing(product); setShowForm(true); setMenuId(null); }}><Edit3 size={14}/> Edit</button>
                        <button onClick={() => deleteProduct(product.id)} className="danger"><Trash2 size={14}/> Delete</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan="7" className="empty-cell">No products found.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      {showForm && <ProductForm product={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSave={saveProduct}/>}
    </main>
  );
}

function ProductForm({ product, onClose, onSave }) {
  const [form, setForm] = useState(product ? { ...product } : { name: "", category: "Grocery", pack: "1 kg", price: 0, stock: 0, emoji: "📦", image: "" });

  const set = (key, value) => setForm(current => ({ ...current, [key]: value }));

  const onImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      alert("Please choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => set("image", reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return alert("Please enter a product name.");
    onSave({ ...form, price: Number(form.price) || 0, stock: Number(form.stock) || 0 });
  };

  return (
    <div className="modal-backdrop">
      <form className="modal" onSubmit={submit}>
        <div className="modal-head">
          <div><h2>{product ? "Edit product" : "Add product"}</h2><p>Update your wholesale product information.</p></div>
          <button type="button" className="icon-btn" onClick={onClose}><X/></button>
        </div>

        <div className="upload-field">
          <div className="upload-preview">
            {form.image ? <img src={form.image} alt="Product preview" /> : <span>{form.emoji}</span>}
          </div>
          <div className="upload-copy">
            <b>Product image</b>
            <small>Any image size is automatically contained inside the image box.</small>
            <label className="upload-button"><ImagePlus size={15}/> Choose image<input type="file" accept="image/*" onChange={onImage}/></label>
          </div>
        </div>

        <div className="form-grid">
          <div className="field wide-field"><label>Product name</label><input className="input" value={form.name} onChange={e => set("name", e.target.value)} placeholder="e.g. Tata Sampann Dal"/></div>
          <div className="field"><label>Category</label><select className="input" value={form.category} onChange={e => set("category", e.target.value)}>{categories.filter(x => x !== "All").map(x => <option key={x}>{x}</option>)}</select></div>
          <div className="field"><label>Pack size</label><input className="input" value={form.pack} onChange={e => set("pack", e.target.value)}/></div>
          <div className="field"><label>Wholesale price</label><input className="input" type="number" min="0" value={form.price} onChange={e => set("price", e.target.value)}/></div>
          <div className="field"><label>Stock</label><input className="input" type="number" min="0" value={form.stock} onChange={e => set("stock", e.target.value)}/></div>
          <div className="field"><label>Fallback icon</label><input className="input" value={form.emoji} onChange={e => set("emoji", e.target.value)}/></div>
        </div>

        <div className="modal-actions">
          <button type="button" className="secondary" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary"><Check size={16}/> Save product</button>
        </div>
      </form>
    </div>
  );
}