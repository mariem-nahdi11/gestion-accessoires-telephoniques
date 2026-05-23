"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories, deleteCategory } from "@/lib/api";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    getCategories()
      .then((r) => setCategories(r.data))
      .catch(() => setError("Impossible de charger les catégories."))
      .finally(() => setLoading(false));
  }, []);

  const confirmDelete = async () => {
    try {
      await deleteCategory(deleteTarget.id);
      setCategories((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Catégories</h1>
          <p className="page-subtitle">{categories.length} catégorie(s)</p>
        </div>
        <Link href="/categories/new" className="btn btn-primary">+ Ajouter</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        {loading ? (
          <div className="loading"><div className="spinner" /> Chargement...</div>
        ) : categories.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📂</div>
            <p>Aucune catégorie trouvée</p>
            <Link href="/categories/new" className="btn btn-primary btn-sm" style={{marginTop:"0.5rem"}}>
              + Ajouter
            </Link>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Nom</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, i) => (
                <tr key={cat.id}>
                  <td style={{color:"var(--text-muted)"}}>{i + 1}</td>
                  <td className="td-name">{cat.nom}</td>
                  <td>{cat.description || <span style={{color:"var(--text-muted)"}}>—</span>}</td>
                  <td>
                    <div className="actions-cell">
                      <Link href={`/categories/${cat.id}/edit`} className="btn btn-ghost btn-sm">✏️ Modifier</Link>
                      <button onClick={() => setDeleteTarget(cat)} className="btn btn-danger btn-sm">🗑️ Supprimer</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {deleteTarget && (
        <div className="modal-overlay" onClick={() => setDeleteTarget(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-title">Confirmer la suppression</div>
            <div className="modal-desc">Voulez-vous supprimer <strong>{deleteTarget.nom}</strong> ?</div>
            <div className="modal-actions">
              <button onClick={() => setDeleteTarget(null)} className="btn btn-ghost">Annuler</button>
              <button onClick={confirmDelete} className="btn btn-danger">Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}