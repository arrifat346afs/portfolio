import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";
import { useState } from "react";
import { gitInfo } from "../server/github";
import { github } from "../data/profile";
export default function Activity() {
  const [client] = useState(() => new QueryClient());
  return (
    <QueryClientProvider client={client}>
      <Feed />
    </QueryClientProvider>
  );
}
function Feed() {
  const { data, isPending } = useQuery({
    queryKey: ["github"],
    queryFn: () => gitInfo(),
    staleTime: 900000,
    retry: false,
    enabled: typeof window !== "undefined",
  });
  return (
    <section className="wrap section">
      <div className="sectionhead">
        <h2>GitHub activity</h2>
        <a href={github}>View GitHub ↗</a>
      </div>
      <div className="min-h-40" aria-live="polite">
        {!data ? (
          <p>
            {isPending
              ? "Checking public repositories…"
              : "Live data is unavailable. Browse the projects above or visit GitHub."}
          </p>
        ) : (
          <>
            {data.events.slice(0, 3).map((e, i) => (
              <p key={i}>
                {e.date.slice(0, 10)} · {e.type.replace(/Event$/, "")} ·{" "}
                {e.repo}
              </p>
            ))}
            {[false, true].map((fork) => (
              <details key={String(fork)} className="my-4">
                <summary className="cursor-pointer">
                  {fork ? "Forks" : "Original repositories"}
                </summary>
                {data.items
                  .filter((r) => r.fork === fork)
                  .map((r) => (
                    <div key={r.name} className="my-4">
                      <a
                        className="accent break-all"
                        href={github + "/" + r.name}
                      >
                        {r.name}
                      </a>
                      <p>
                        {r.language} · {r.stars} stars · {r.forks} forks ·
                        Updated {r.updated.slice(0, 10)}{" "}
                        {r.tag &&
                          " · " +
                            r.tag +
                            " · " +
                            r.downloads +
                            " release asset downloads"}
                      </p>
                    </div>
                  ))}
              </details>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
