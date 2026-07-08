import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "../globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

// Admin panel is a separate root layout (Next.js "multiple root layouts"
// pattern) so it never inherits the public Navbar/Footer/WhatsApp button.
export const metadata: Metadata = {
  title: "Admin Panel | Waqar Ali",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${inter.variable} antialiased bg-offwhite text-navy`}>
        {children}
      </body>
    </html>
  );
}
