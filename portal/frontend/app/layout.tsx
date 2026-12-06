import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LKBB Pasopati Championship III — Portal Utama & Sistem Penilaian",
  description: "Portal utama dan sistem penilaian LKBB Pasopati Championship III.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
