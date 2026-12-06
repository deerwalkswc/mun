import type { Metadata } from "next";
import RegisterSuccess from "../../../../components/register/RegisterSuccess";

export const metadata: Metadata = {
  title: "Registration Successful (v1) | MUN 4.0",
  description: "Your DWIT MUN 4.0 registration was submitted successfully.",
};

export default function Page() {
  return <RegisterSuccess />;
}
