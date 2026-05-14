import type { Metadata } from "next";
import "../src/styles.css";

export const metadata: Metadata = {
  title: "Category Limits",
  description: "Finzla technical assessment category limit tracker"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
