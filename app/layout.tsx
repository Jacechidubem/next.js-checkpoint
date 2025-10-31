import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Jace's Portfolio",
  description: "A Next.js portfolio built by Jace Enyinnia",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-800 font-sans">
        <Navbar />
        <main className="min-h-screen p-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
