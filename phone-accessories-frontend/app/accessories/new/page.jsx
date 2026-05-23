"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createAccessory, getCategories, getBrands } from "@/lib/api";

export default function NewAccessoryPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", price: "", stock: "", type: "", categoryId: "", brandId: "" });
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCategories().then((r) => setCategories(r.data)).catch(() => {});
    getBrands().then((r) => setBrands(r.data)).catch(() => {});
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createAccessory({
      nom: form.name,
      prix: parseFloat(form.price),
      stock: parseInt(form.stock),
      type: form.type,
      marque: { id: parseInt(form.brandId) },
      categorie: { id: parseInt(form.categoryId) },
});
      
      router.push("/accessories");
    } catch {
      setError("Erreur lors de la création. Vérifiez les champs.");
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Nouvel Accessoire</h1>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nom</label>
            <input name="name" value={form.name} onChange={handleChange} required className="form-input" placeholder="Ex: Coque iPhone 15" />
          </div>

          <div className="form-group">
            <label className="form-label">Type</label>
            <input name="type" value={form.type} onChange={handleChange} required className="form-input" placeholder="Ex: Coque, Chargeur, Écouteurs..." />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label className="form-label">Prix (DT)</label>
              <input name="price" type="number" step="0.01" min="0" value={form.price} onChange={handleChange} required className="form-input" placeholder="0.00" />
            </div>
            <div className="form-group">
              <label className="form-label">Stock</label>
              <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required className="form-input" placeholder="0" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Catégorie</label>
            <select name="categoryId" value={form.categoryId} onChange={handleChange} className="form-select">
              <option value="">— Sélectionner —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Marque</label>
            <select name="brandId" value={form.brandId} onChange={handleChange} className="form-select">
              <option value="">— Sélectionner —</option>
              {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" disabled={loading} className="btn btn-success">
              {loading ? "Création..." : "✅ Créer"}
            </button>
            <button type="button" onClick={() => router.push("/accessories")} className="btn btn-ghost">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}