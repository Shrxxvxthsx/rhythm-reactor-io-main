import { createFileRoute, Link } from "@tanstack/react-router";
import { Search as SearchIcon } from "lucide-react";
import { useState } from "react";
import { TopBar } from "@/components/TopBar";
import { playlists } from "@/lib/music-data";

export const Route = createFileRoute("/search")({
  head: () => ({
    meta: [
      { title: "Search — Wavefly" },
      { name: "description", content: "Search for songs, artists, and playlists." },
    ],
  }),
  component: SearchPage,
});

const categories = [
  { label: "Pop", gradient: "from-pink-500 to-rose-700" },
  { label: "Hip-Hop", gradient: "from-amber-500 to-orange-800" },
  { label: "Rock", gradient: "from-red-600 to-red-900" },
  { label: "Electronic", gradient: "from-cyan-500 to-blue-800" },
  { label: "Jazz", gradient: "from-yellow-600 to-amber-900" },
  { label: "Indie", gradient: "from-fuchsia-500 to-purple-800" },
  { label: "Chill", gradient: "from-teal-500 to-emerald-800" },
  { label: "Workout", gradient: "from-lime-500 to-green-800" },
  { label: "Focus", gradient: "from-indigo-500 to-violet-900" },
  { label: "Sleep", gradient: "from-slate-500 to-zinc-900" },
  { label: "Latin", gradient: "from-orange-500 to-red-700" },
  { label: "Country", gradient: "from-amber-700 to-stone-900" },
];

function SearchPage() {
  const [q, setQ] = useState("");
  const results = q
    ? playlists.filter(
        (p) =>
          p.title.toLowerCase().includes(q.toLowerCase()) ||
          p.tracks.some(
            (t) =>
              t.title.toLowerCase().includes(q.toLowerCase()) ||
              t.artist.toLowerCase().includes(q.toLowerCase()),
          ),
      )
    : [];

  return (
    <div className="min-h-full">
      <TopBar>
        <div className="relative ml-4 w-[360px] max-w-[60vw]">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="What do you want to play?"
            className="w-full h-10 rounded-full bg-elevated pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
      </TopBar>

      <div className="px-6 pb-10">
        {q ? (
          <>
            <h2 className="text-xl font-bold mb-4 text-foreground">
              Results for "{q}"
            </h2>
            {results.length ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {results.map((pl) => (
                  <Link
                    key={pl.id}
                    to="/playlist/$id"
                    params={{ id: pl.id }}
                    className="rounded-lg bg-elevated p-4 card-hover"
                  >
                    <img
                      src={pl.cover}
                      alt=""
                      className="aspect-square w-full rounded-md object-cover mb-3"
                    />
                    <div className="text-sm font-bold text-foreground truncate">{pl.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{pl.owner}</div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">No matches. Try another search.</p>
            )}
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold mb-5 text-foreground">Browse all</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {categories.map((c) => (
                <div
                  key={c.label}
                  className={`relative aspect-square rounded-lg overflow-hidden bg-gradient-to-br ${c.gradient} p-4 cursor-pointer hover:scale-[1.02] transition-transform`}
                >
                  <span className="text-xl font-bold text-white drop-shadow">{c.label}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
