"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getBrands, deleteBrand } from "@/lib/api";

export default function BrandsPage() {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    getBrands()
      .then((r) => setBrands(r.data))
      .catch(() => setError("Impossible de charger les marques."))
      .finally(() => setLoading(false));
  }, []);

  const confirmDelete = async () => {
    try {
      await deleteBrand(deleteTarget.id);
      setBrands((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Marques</h1>
          <p className="page-subtitle">{brands.length} marque(s)</p>
        </div>
        <Link href="/brands/new" className="btn btn-primary">+ Ajouter</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        {loading ? (
          <div className="loading"><div className="spinner" /> Chargement...</div>
        ) : brands.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🏷️</div>
            <p>Aucune marque trouvée</p>
            <Link href="/brands/new" className="btn btn-primary btn-sm" style={{marginTop:"0.5rem"}}>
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
              {brands.map((brand, i) => (
                <tr key={brand.id}>
                  <td style={{color:"var(--text-muted)"}}>{i + 1}</td>
                  <td className="td-name">{brand.nom}</td>
                  <td>{brand.description || <span style={{color:"var(--text-muted)"}}>—</span>}</td>
                  <td>
                    <div className="actions-cell">
                      <Link href={`/brands/${brand.id}/edit`} className="btn btn-ghost btn-sm">✏️ Modifier</Link>
                      <button onClick={() => setDeleteTarget(brand)} className="btn btn-danger btn-sm">🗑️ Supprimer</button>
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