import { useCallback, useEffect, useMemo, useReducer, useState } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";

const favoritiesReducer = (state, action) => {
  const newState = new Set(state);

  switch (action.type) {
    case "ADD_FAVORITE":
      newState.add(action.payload);
      break;
    case "REMOVE_FAVORITE":
      newState.delete(action.payload);
      break;
  }
  return newState;
};

function App() {
  const { photos, loading, error } = useFetchPhotos();
  const [search, setSearch] = useState("");
  const [favorites, dispatch] = useReducer(favoritiesReducer, new Set(JSON.parse(localStorage.getItem("favorites")) || []),
  );

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  const handleSearchChange = useCallback(
    (e) => setSearch(e.target.value),
    [setSearch],
  );

  const filteredPhotos = useMemo(
    () =>
      photos.filter((photo) =>
        photo.author.toLowerCase().includes(search.toLowerCase()),
      ),
    [photos, search],
  );

  const toggleFavorite = useCallback(
    (photoId) => {
      dispatch({
        type: favorites.has(photoId) ? "REMOVE_FAVORITE" : "ADD_FAVORITE",
        payload: photoId,
      });
    },
    [dispatch, favorites],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="mx-auto flex max-w-6xl flex-col gap-6 rounded-b-2xl bg-white/60 px-4 py-10 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Photo Explorer
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Browse photos and save your favorites.
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <span className="rounded-full bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700">
            Favorites: {favorites.size}
          </span>
          <div className="w-full max-w-sm">
            <label className="sr-only" htmlFor="photo-search">
              Search photos by author
            </label>
            <input
              id="photo-search"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200 placeholder:text-slate-400"
              type="text"
              value={search}
              onChange={handleSearchChange}
              placeholder="Search by author"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12">
        {loading ? (
          <div className="flex justify-center py-20 text-lg font-medium text-slate-600">
            Loading photos...
          </div>
        ) : error ? (
          <div className="flex justify-center py-20 text-lg font-medium text-red-600">
            Error loading photos
          </div>
        ) : filteredPhotos.length === 0 ? (
          <div className="flex justify-center py-20 text-lg font-medium text-slate-600">
            No photos match your search.
          </div>
        ) : (
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {filteredPhotos.map((photo) => (
              <article
                key={photo.id}
                className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
              >
                <img
                  className="h-52 w-full object-cover"
                  src={photo.download_url}
                  alt={photo.author}
                />
                <div className="flex flex-col gap-3 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">
                      {photo.author}
                    </p>
                    <button
                      className={
                        "inline-flex h-9 w-9 items-center justify-center rounded-full border transition " +
                        (favorites.has(photo.id)
                          ? "border-rose-500 bg-rose-50 text-rose-600"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50")
                      }
                      onClick={() => toggleFavorite(photo.id)}
                      aria-label={
                        favorites.has(photo.id)
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                    >
                      <span className="text-lg leading-none">
                        {favorites.has(photo.id) ? "♥" : "♡"}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
