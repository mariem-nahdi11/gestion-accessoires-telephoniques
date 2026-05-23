"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getAccessories, deleteAccessory } from "@/lib/api";

export default function AccessoriesPage() {
  const [accessories, setAccessories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  useEffect(() => {
    getAccessories()
      .then((r) => setAccessories(r.data))
      .catch(() => setError("Impossible de charger les accessoires."))
      .finally(() => setLoading(false));
  }, []);

  const confirmDelete = async () => {
    try {
      await deleteAccessory(deleteTarget.id);
      setAccessories((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch {
      alert("Erreur lors de la suppression.");
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Accessoires</h1>
          <p className="page-subtitle">{accessories.length} article(s)</p>
        </div>
        <Link href="/accessories/new" className="btn btn-primary">+ Ajouter</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        {loading ? (
          <div className="loading"><div className="spinner" /> Chargement...</div>
        ) : accessories.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📱</div>
            <p>Aucun accessoire trouvé</p>
            <Link href="/accessories/new" className="btn btn-primary btn-sm" style={{marginTop:"0.5rem"}}>
              + Ajouter le premier
            </Link>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Type</th>
                <th>Prix</th>
                <th>Stock</th>
                <th>Catégorie</th>
                <th>Marque</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {accessories.map((acc) => (
                <tr key={acc.id}>
                  <td className="td-name">{acc.name}</td>
                  <td><span className="badge badge-blue">{acc.type}</span></td>
                  <td>{Number(acc.price).toFixed(2)} DT</td>
                  <td className={acc.stock < 5 ? "stock-low" : "stock-ok"}>{acc.stock}</td>
                  <td>{acc.category?.name ?? "—"}</td>
                  <td>{acc.brand?.name ?? "—"}</td>
                  <td>
                    <div className="actions-cell">
                      <Link href={`/accessories/${acc.id}/edit`} className="btn btn-ghost btn-sm">✏️ Modifier</Link>
                      <button onClick={() => setDeleteTarget(acc)} className="btn btn-danger btn-sm">🗑️ Supprimer</button>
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
            <div className="modal-desc">Voulez-vous supprimer <strong>{deleteTarget.name}</strong> ?</div>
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