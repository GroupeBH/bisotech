import type { Metadata } from "next";
import { getContent } from "../content";
import ContactView from "../views/contact-view";

export const metadata: Metadata = getContent("fr").contact.meta;

export default function Page() {
  return <ContactView locale="fr" />;
}
