import type { Metadata } from "next";
import { getContent } from "../../content";
import CookiesView from "../../views/cookies-view";

export const metadata: Metadata = getContent("en").cookies.meta;

export default function Page() {
  return <CookiesView locale="en" />;
}
