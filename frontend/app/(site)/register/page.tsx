import type { Metadata } from "next";
import Register from "../../section/Register";

export const metadata: Metadata = {
  title: "Registration | MUN 4.0",
  description:
    "Register as a delegate for DWIT MUN 4.0 and secure your committee preferences.",
};

export default function Page() {
  return <Register />;
}
