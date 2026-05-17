import { Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { player } from "@/lib/player-store";
import type { Playlist } from "@/lib/music-data";

export function PlaylistCard({ playlist }: { playlist: Playlist }) {
  return (
    <Link
      to="/playlist/$id"
      params={{ id: playlist.id }}
      className="group relative block rounded-lg bg-elevated p-4 card-hover"
    >
      <div className="relative mb-4">
        <img
          src={playlist.cover}
          alt=""
          loading="lazy"
          className="aspect-square w-full rounded-md object-cover shadow-lg"
        />
        <button
          onClick={(e) => {
            e.preventDefault();
            player.playTrack(playlist.tracks[0], playlist.tracks);
          }}
          className="absolute bottom-2 right-2 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all hover:scale-105"
          aria-label={`Play ${playlist.title}`}
        >
          <Play className="h-5 w-5 ml-0.5" fill="currentColor" />
        </button>
      </div>
      <h3 className="text-base font-bold text-foreground truncate">{playlist.title}</h3>
      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{playlist.description}</p>
    </Link>
  );
}

export function PlaylistRow({ title, items }: { title: string; items: Playlist[] }) {
  return (
    <section className="px-6">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-2xl font-bold tracking-tight text-foreground hover:underline cursor-pointer">
          {title}
        </h2>
        <button className="text-xs font-bold text-muted-foreground hover:underline">
          Show all
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {items.map((pl) => (
          <PlaylistCard key={pl.id} playlist={pl} />
        ))}
      </div>
    </section>
  );
}
