import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";

export const metadata: Metadata = {
  title: "MUN 4.0",
  description:
    "MUN 4.0, hosted by the DeerExpress Club of Deerwalk Institue of Technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
<<<<<<< HEAD
    <html lang="en" className={`h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
      </body>
=======
    <html
      lang="en"
      className={`h-full antialiased`}
    >
      {/* <Navbar /> */}
      <body className="min-h-full flex flex-col">{children}</body>
>>>>>>> 7af1d3b (feat: implement committee and agenda sections with dynamic card rendering (work in progress))
    </html>
  );
}
