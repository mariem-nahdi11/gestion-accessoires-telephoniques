import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Phone Accessories Manager",
  description: "Gestion des accessoires téléphoniques",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="page-layout">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}