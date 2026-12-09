import type { Metadata } from "next";
import Header from "@/components/Header";
import { Side } from "@/components/Sections";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "George Munday", template: "%s · George Munday" },
  description: "Software Engineering Apprentice at Dedalus. Full-stack TypeScript, Next.js and MongoDB. Open to junior developer roles from 2029.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <div className="page">
          <main className="main">{children}</main>
          <Side />
        </div>
        <footer>© 2026 George Munday · Contributions from the personal (GeorgeMunday) and work (George-Mundayd) GitHub accounts, snapshot taken 9 December 2026.</footer>
      </body>
    </html>
  );
}
