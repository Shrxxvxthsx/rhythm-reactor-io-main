import { createFileRoute, Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { PlaylistRow } from "@/components/PlaylistCard";
import { recentlyPlayed, madeForYou, popularAlbums } from "@/lib/music-data";
import { player } from "@/lib/player-store";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Wavefly — Home" },
      { name: "description", content: "Your daily mix, recently played and new releases." },
    ],
  }),
  component: HomePage,
});

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
};

function HomePage() {
  return (
    <div className="pb-8 gradient-hero min-h-full">
      <TopBar />
      <div className="px-6 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">{greeting()}</h1>
      </div>

      {/* Quick-pick grid */}
      <div className="px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
        {recentlyPlayed.map((pl) => (
          <Link
            key={pl.id}
            to="/playlist/$id"
            params={{ id: pl.id }}
            className="group relative flex items-center gap-4 rounded-md bg-elevated hover:bg-elevated-hover overflow-hidden card-hover"
          >
            <img src={pl.cover} alt="" className="h-16 w-16 object-cover" />
            <span className="flex-1 text-sm font-bold text-foreground truncate pr-2">
              {pl.title}
            </span>
            <button
              onClick={(e) => {
                e.preventDefault();
                player.playTrack(pl.tracks[0], pl.tracks);
              }}
              className="mr-4 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all hover:scale-105"
              aria-label={`Play ${pl.title}`}
            >
              <Play className="h-5 w-5 ml-0.5" fill="currentColor" />
            </button>
          </Link>
        ))}
      </div>

      <div className="space-y-10">
        <PlaylistRow title="Made for you" items={madeForYou} />
        <PlaylistRow title="Popular albums" items={popularAlbums} />
        <PlaylistRow title="Jump back in" items={recentlyPlayed} />
      </div>
    </div>
  );
}
