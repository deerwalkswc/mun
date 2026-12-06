import type { Metadata } from "next";
import OrganizerPage from "../../components/organizers/OrganizerPage";

export const metadata: Metadata = {
  title: "Organizers | MUN 4.0",
};

export default function Page() {
  return <OrganizerPage />;
}
