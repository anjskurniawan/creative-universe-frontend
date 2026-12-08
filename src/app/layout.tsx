import type { Metadata } from "next";
import "./globals.css";
import { ClientProvider } from "./provider";

export const metadata: Metadata = {
  title: "Creative Universe | UI/UX",
  description: "Functional frontend prototype for Creative Universe UI/UX design, development, and validation.",
  icons: {
    icon: { url: "/brand/logo.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col"><ClientProvider>{children}</ClientProvider></body>
    </html>
  );
}
