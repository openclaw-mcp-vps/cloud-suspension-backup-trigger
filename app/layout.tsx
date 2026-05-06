import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CloudGuard — Auto-backup when cloud providers suspend your account",
  description: "Monitors cloud provider APIs and billing alerts for suspension indicators, then automatically triggers cross-cloud backups before it's too late."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="c9cd4ccc-8b35-4a44-94d6-42a5475b0273"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
