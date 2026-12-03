import type { Metadata } from "next";
import { getContent } from "../content";
import HubView from "../views/hub-view";

export const metadata: Metadata = getContent("fr").hub.meta;

export default function Page() {
  return <HubView locale="fr" />;
}
