import type { Metadata } from "next";
import { getContent } from "../content";
import HomeView from "../views/home-view";

export const metadata: Metadata = getContent("en").home.meta;

export default function Page() {
  return <HomeView locale="en" />;
}
