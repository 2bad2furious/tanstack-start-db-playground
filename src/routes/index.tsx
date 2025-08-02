import {
  createCollection,
  createOptimisticAction,
  useLiveQuery,
} from "@tanstack/react-db";
import { useQuery } from "@tanstack/react-query";
import { queryCollectionOptions } from "@tanstack/query-db-collection";
import { createFileRoute } from "@tanstack/react-router";
import { reactQueryClient } from "~/constants";
export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const { data, isLoading } = useLiveQuery((q) =>
    q.from({ film: filmsCollection })
  );

  return (
    <div className="p-2 flex flex-col gap-4">
      <h3>Welcome Home!!!</h3>
      {isLoading && <span>Loading...</span>}
      {data && (
        <section className="grid grid-cols-2 gap-2">
          {data.map((v) => (
            <article
              key={v.episode_id}
              className="flex border p-4 rounded justify-between"
            >
              <h3 className="text-lg">{v.title}</h3>
              <button onClick={() => toggleLike(v)}>
                {!v.liked ? "Like" : "Dislike"}
              </button>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}

const QUERY_OPTIONS = {
  queryKey: ["movies"],
  queryFn: () => {
    return fetch("https://swapi.info/api/films").then(
      (res) => res.json() as Promise<Film[]>
    );
  },
};

const filmsCollection = createCollection(
  queryCollectionOptions({
    ...QUERY_OPTIONS,
    queryClient: reactQueryClient,
    getKey: (item) => item.episode_id,
  })
);

interface Film {
  title: string;
  episode_id: number;
  // fake attrs
  liked: boolean;
}

const toggleLike = createOptimisticAction<Film>({
  onMutate: (film) => {
    // Instantly applies the local optimistic state.
    filmsCollection.update(film.episode_id, (v) => (v.liked = !v.liked));
  },
  mutationFn: async (film, { transaction }) => {
    console.log("TODO perform update 2", transaction.mutations);
    await new Promise((r) => setTimeout(r, 3000));
  },
});
