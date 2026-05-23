"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createCategory } from "@/lib/api";

export default function NewCategoryPage() {
  const router = useRouter();
  const [form, setForm] = useState({ nom: "", description: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createCategory({ nom: form.nom, description: form.description });
      router.push("/categories");
    } catch {
      setError("Erreur lors de la création.");
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Nouvelle Catégorie</h1>
      </div>
      {error && <div className="alert alert-error">{error}</div>}
      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nom</label>
            <input name="nom" value={form.nom} onChange={handleChange} required className="form-input" placeholder="Ex: Coques de protection" />
          </div>
          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} className="form-textarea" placeholder="Description optionnelle..." />
          </div>
          <div className="form-actions">
            <button type="submit" disabled={loading} className="btn btn-success">
              {loading ? "Création..." : "✅ Créer"}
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