"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { getCategory, updateCategory } from "@/lib/api";

export default function EditCategoryPage() {
  const router = useRouter();
  const { id } = useParams();
  const [form, setForm] = useState({ nom: "", description: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    getCategory(id)
      .then((r) => setForm({ nom: r.data.nom ?? "", description: r.data.description ?? "" }))
      .catch(() => setError("Impossible de charger la catégorie."))
      .finally(() => setFetching(false));
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await updateCategory(id, { nom: form.nom, description: form.description });
      router.push("/categories");
    } catch {
      setError("Erreur lors de la mise à jour.");
      setLoading(false);
    }
  };

  if (fetching) return <div className="loading"><div className="spinner" /> Chargement...</div>;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Modifier la Catégorie</h1>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nom</label>
            <input name="nom" value={form.nom} onChange={handleChange} required className="form-input" />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="form-textarea" />
          </div>
          <div className="form-actions">
            <button type="submit" disabled={loading} className="btn btn-primary">
              {loading ? "Sauvegarde..." : "💾 Sauvegarder"}
            </button>
            <button type="button" onClick={() => router.push("/categories")} className="btn btn-ghost">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}