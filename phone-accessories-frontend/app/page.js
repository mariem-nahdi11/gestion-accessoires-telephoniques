import Link from "next/link";

const cards = [
  {
    title: "Accessoires",
    description: "Gérer les accessoires téléphoniques",
    href: "/accessories",
    icon: "📱",
    colorClass: "icon-blue",
  },
  {
    title: "Catégories",
    description: "Organiser par type d'accessoire",
    href: "/categories",
    icon: "📂",
    colorClass: "icon-green",
  },
  {
    title: "Marques",
    description: "Gérer les marques partenaires",
    href: "/brands",
    icon: "🏷️",
    colorClass: "icon-purple",
  },
];

export default function Dashboard() {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Gestion des accessoires téléphoniques</p>
        </div>
      </div>

      <div className="dashboard-grid">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="dashboard-card">
            <div className={`dashboard-card-icon ${card.colorClass}`}>
              {card.icon}
            </div>
            <div className="dashboard-card-title">{card.title}</div>
            <div className="dashboard-card-desc">{card.description}</div>
            <div className="dashboard-card-arrow">Voir tout →</div>
          </Link>
        ))}
      </div>
    </div>
  );
}