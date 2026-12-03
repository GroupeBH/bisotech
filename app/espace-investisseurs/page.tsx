import type { Metadata } from "next";
import { getContent } from "../content";
import InvestorsView from "../views/investors-view";

export const metadata: Metadata = getContent("fr").investors.meta;

export default function Page() {
  return <InvestorsView locale="fr" />;
}
