import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cartwell — More value in every cart",
  description: "Member-only savings on groceries, electronics, home and more.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
