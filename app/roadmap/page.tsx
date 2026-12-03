import type { Metadata } from "next";
import { getContent } from "../content";
import RoadmapView from "../views/roadmap-view";

export const metadata: Metadata = getContent("fr").roadmap.meta;

export default function Page() {
  return <RoadmapView locale="fr" />;
}
