import type { Metadata } from "next";
import { getContent } from "../../content";
import ContactView from "../../views/contact-view";

export const metadata: Metadata = getContent("en").contact.meta;

export default function Page() {
  return <ContactView locale="en" />;
}
