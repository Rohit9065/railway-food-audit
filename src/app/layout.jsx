import "./globals.css";
import { AuthProvider } from "@/store/AuthContext";
import { Navbar } from "@/components/react-frontend/common/Navbar";
import { Footer } from "@/components/react-frontend/common/Footer";

export const metadata = {
  title: "RailAahar - Railway Food Quality & Hygiene Audit Platform",
  description:
    "Indian Railways passenger meal feedback, QR packaging verification, and quality audit management platform.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 antialiased selection:bg-orange-600 selection:text-white">
        <AuthProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
