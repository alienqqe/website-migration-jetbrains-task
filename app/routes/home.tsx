import type { Route } from "./+types/home";
import { OverviewPage } from "../page/index/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Kotlin" },
    {
      name: "description",
      content: "Kotlin homepage migrated to React Router 7 framework mode with SSR",
    },
  ];
}

export default function Home() {
  return <OverviewPage />;
}
