import type { Metadata } from "next";
import { getContent } from "../../content";
import AboutView from "../../views/about-view";

export const metadata: Metadata = getContent("en").about.meta;

export default function Page() {
  return <AboutView locale="en" />;
}
