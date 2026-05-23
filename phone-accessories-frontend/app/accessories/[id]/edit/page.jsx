"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getAccessory, updateAccessory, getCategories, getBrands } from "@/lib/api";

export default function EditAccessoryPage() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({ nom: "", prix: "", stock: "", type: "", categorieId: "", marqueId: "" });
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    Promise.all([getAccessory(id), getCategories(), getBrands()])
      .then(([accRes, catRes, brandRes]) => {
        const a = accRes.data;
        setForm({
          nom: a.nom ?? "",
          prix: a.prix ?? "",
          stock: a.stock ?? "",
          type: a.type ?? "",
          categorieId: a.categorie?.id ?? "",
          marqueId: a.marque?.id ?? "",
        });
        setCategories(catRes.data);
        setBrands(brandRes.data);
      })
      .catch(() => setError("Impossible de charger l'accessoire."))
      .finally(() => setFetching(false));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await updateAccessory(id, {
        nom: form.nom,
        type: form.type,
        prix: parseFloat(form.prix),
        stock: parseInt(form.stock),
        categorie: { id: parseInt(form.categorieId) },
        marque: { id: parseInt(form.marqueId) },
      });
      router.push("/accessories");
    } catch {
      setError("Erreur lors de la mise à jour.");
      setLoading(false);
    }
  };

  if (fetching) return <div className="loading"><div className="spinner" /> Chargement...</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Modifier l'Accessoire</h1>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nom</label>
            <input name="nom" value={form.nom} onChange={handleChange} required className="form-input" />
          </div>
          <div className="form-group">
            <label className="form-label">Type</label>
            <input name="type" value={form.type} onChange={handleChange} required className="form-input" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div className="form-group">
              <label className="form-label">Prix (DT)</label>
              <input name="prix" type="number" step="0.01" min="0" value={form.prix} onChange={handleChange} required className="form-input" />
            </div>
            <div className="form-group">
              <label className="form-label">Stock</label>
              <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} required className="form-input" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Catégorie</label>
            <select name="categorieId" value={form.categorieId} onChange={handleChange} required className="form-select">
              <option value="">— Sélectionner —</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.nom}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Marque</label>
            <select name="marqueId" value={form.marqueId} onChange={handleChange} required className="form-select">
              <option value="">— Sélectionner —</option>
              {brands.map((b) => <option key={b.id} value={b.id}>{b.nom}</option>)}
            </select>
          </div>
          <div className="form-actions">
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? "Sauvegarde..." : "💾 Sauvegarder"}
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