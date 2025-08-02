import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const { data, isPending } = useQuery(QUERY_OPTIONS);

  return (
    <div className="p-2 flex flex-col gap-4">
      <h3>Welcome Home!!!</h3>
      {isPending && <span>Loading...</span>}
      {data && (
        <section className="grid grid-cols-2 gap-2">
          {data.map((v) => (
            <article
              key={v.episode_id}
              className="flex border p-4 rounded justify-between"
            >
              <h3 className="text-lg">{v.title}</h3>
              <button>{!v.liked ? "Like" : "Dislike"}</button>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

const QUERY_OPTIONS = {
  queryKey: ["movies"],
  queryFn: () =>
    fetch("https://swapi.info/api/films").then(
      (res) => res.json() as Promise<Film[]>
    ),
};

interface Film {
  title: string;
  episode_id: number;
  // fake attr
  liked?: boolean;
}
