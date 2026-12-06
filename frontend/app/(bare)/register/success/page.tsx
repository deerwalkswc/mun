import type { Metadata } from "next";
import RegisterSuccessV2 from "../../../components/register/RegisterSuccessV2";

export const metadata: Metadata = {
  title: "Registration Successful | MUN 4.0",
  description: "Your DWIT MUN 4.0 registration was submitted successfully.",
};

export default function Page() {
  return <RegisterSuccessV2 />;
}
