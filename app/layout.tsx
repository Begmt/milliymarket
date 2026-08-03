import type { Metadata } from "next";
import "./globals.css";
import "./portal.css";
import "./manage.css";
import "./demo.css";
import "./mobile-polish.css";

export const metadata: Metadata = {
  title: "Milliy Market — больше выгоды в каждой корзине",
  description: "Клубный маркетплейс с выгодными ценами на продукты, электронику и товары для дома.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
