import { createFileRoute } from "@tanstack/react-router";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { useState } from "react";
import FeaturedProjects from "../components/FeaturedProjects";
import {
  ContactClose,
  Experience,
  Hero,
  LinuxFeature,
  Toolkit,
} from "../components/PortfolioSections";
import OpenSource from "../components/OpenSource";
import { seo } from "../data/seo";
import { gitInfo } from "../server/github";
import "../portfolio.css";

export const Route = createFileRoute("/")({
  head: () => seo("/", "Home"),
  component: HomeRoute,
});

function HomeRoute() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <Home />
    </QueryClientProvider>
  );
}

function Home() {
  const { data, isPending } = useQuery({
    queryKey: ["github"],
    queryFn: () => gitInfo(),
    staleTime: 900_000,
    retry: false,
    enabled: typeof window !== "undefined",
  });
  return (
    <div className="folio">
      <Hero />
      <FeaturedProjects data={data} />
      <Toolkit />
      <LinuxFeature />
      <Experience />
      <OpenSource data={data?.activity} isPending={isPending} />
      <ContactClose />
    </div>
  );
}
