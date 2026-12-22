import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/navbar";

export const metadata: Metadata = {
  title: "ROHAN® | Creative Developer",
  description:
    "Creative developer building thoughtful digital experiences and modern websites.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
{children}

<a
  href="/"
  className="floating-brand"
  aria-label="BUILTBYRK home"
>
  <img src="/builtbyrk-logo.png" alt="BUILTBYRK" />
</a>
      </body>
    </html>
  );
}