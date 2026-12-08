
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dima Community",
  description: "Официальный портал сообщества Dima Community",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
