"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Dashboard", icon: "⊞" },
    { href: "/accessories", label: "Accessoires", icon: "◈" },
    { href: "/categories", label: "Catégories", icon: "⊟" },
    { href: "/brands", label: "Marques", icon: "◇" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <span className="navbar-logo">📱 PhoneHub</span>
        <ul className="navbar-links">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`navbar-link ${
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href))
                    ? "active"
                    : ""
                }`}
              >
                <span>{link.icon}</span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}