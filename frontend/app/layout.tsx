import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MUN 4.0 | Model United Nations",
  description:
    "MUN 4.0, hosted by the DeerExpress Club of Deerwalk Institue of Technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
