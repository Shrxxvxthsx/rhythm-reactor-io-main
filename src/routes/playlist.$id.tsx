import { createFileRoute, notFound } from "@tanstack/react-router";
import { Play, Pause, Clock, Heart, MoreHorizontal, Search } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { getPlaylist, type Playlist } from "@/lib/music-data";
import { player, usePlayer } from "@/lib/player-store";

export const Route = createFileRoute("/playlist/$id")({
  loader: ({ params }) => {
    const playlist = getPlaylist(params.id);
    if (!playlist) throw notFound();
    return { playlist };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.playlist.title} — Wavefly` },
          { name: "description", content: loaderData.playlist.description },
          { property: "og:title", content: `${loaderData.playlist.title} — Wavefly` },
          { property: "og:description", content: loaderData.playlist.description },
          { property: "og:image", content: loaderData.playlist.cover },
        ]
      : [],
  }),
  component: PlaylistPage,
  notFoundComponent: () => (
    <div className="p-8 text-center text-muted-foreground">Playlist not found.</div>
  ),
});

function PlaylistPage() {
  const { playlist } = Route.useLoaderData() as { playlist: Playlist };
  const s = usePlayer();
  const isThisPlaying =
    s.isPlaying && s.queue.length > 0 && s.queue[0]?.id === playlist.tracks[0]?.id;

  const totalSec = playlist.tracks.reduce((acc, t) => {
    const [m, ss] = t.duration.split(":").map(Number);
    return acc + m * 60 + ss;
  }, 0);
  const totalMin = Math.floor(totalSec / 60);

  return (
    <div className="min-h-full">
      <div className={`bg-gradient-to-b ${playlist.gradient}`}>
        <TopBar />
        <div className="flex flex-col md:flex-row items-end gap-6 p-6 pt-2">
          <img
            src={playlist.cover}
            alt=""
            className="h-44 w-44 md:h-56 md:w-56 rounded-md object-cover shadow-2xl"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white uppercase">Playlist</p>
            <h1 className="text-4xl md:text-7xl font-black tracking-tight text-white my-3 break-words">
              {playlist.title}
            </h1>
            <p className="text-sm text-white/80 mb-2">{playlist.description}</p>
            <div className="text-sm text-white">
              <span className="font-bold">{playlist.owner}</span>
              <span className="text-white/70">
                {" "}
                · {playlist.tracks.length} songs, about {totalMin} min
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-b from-black/40 to-card px-6 pt-6 pb-2 flex items-center gap-6">
        <button
          onClick={() => {
            if (isThisPlaying) player.toggle();
            else player.playTrack(playlist.tracks[0], playlist.tracks);
          }}
          className="h-14 w-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-105 transition-transform shadow-xl"
          aria-label={isThisPlaying ? "Pause" : "Play"}
        >
          {isThisPlaying ? (
            <Pause className="h-6 w-6" fill="currentColor" />
          ) : (
            <Play className="h-6 w-6 ml-0.5" fill="currentColor" />
          )}
        </button>
        <button className="text-muted-foreground hover:text-foreground" aria-label="Like">
          <Heart className="h-8 w-8" />
        </button>
        <button className="text-muted-foreground hover:text-foreground" aria-label="More">
          <MoreHorizontal className="h-7 w-7" />
        </button>
        <div className="ml-auto">
          <button className="text-muted-foreground hover:text-foreground" aria-label="Find in playlist">
            <Search className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* Track list */}
      <div className="px-6 pb-8">
        <div className="grid grid-cols-[16px_4fr_3fr_minmax(60px,1fr)] md:grid-cols-[16px_4fr_3fr_2fr_minmax(60px,1fr)] gap-4 px-4 py-2 border-b border-border text-xs uppercase text-muted-foreground tracking-wider">
          <div className="text-right">#</div>
          <div>Title</div>
          <div className="hidden md:block">Album</div>
          <div className="hidden md:block">Date added</div>
          <div className="text-right">
            <Clock className="h-4 w-4 inline" />
          </div>
        </div>

        {playlist.tracks.map((t, i) => {
          const active = s.current?.id === t.id;
          return (
            <button
              key={t.id}
              onClick={() => player.playTrack(t, playlist.tracks)}
              onDoubleClick={() => player.playTrack(t, playlist.tracks)}
              className={`group w-full grid grid-cols-[16px_4fr_3fr_minmax(60px,1fr)] md:grid-cols-[16px_4fr_3fr_2fr_minmax(60px,1fr)] gap-4 px-4 py-2 rounded-md items-center text-left hover:bg-elevated-hover transition-colors ${
                active ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <div className="text-right tabular-nums text-sm">
                <span className="group-hover:hidden">{i + 1}</span>
                <Play
                  className="h-3 w-3 hidden group-hover:inline ml-auto text-foreground"
                  fill="currentColor"
                />
              </div>
              <div className="flex items-center gap-3 min-w-0">
                <img src={t.cover} alt="" className="h-10 w-10 rounded object-cover shrink-0" />
                <div className="min-w-0">
                  <div className={`text-sm font-medium truncate ${active ? "text-primary" : "text-foreground"}`}>
                    {t.title}
                  </div>
                  <div className="text-xs truncate">{t.artist}</div>
                </div>
              </div>
              <div className="hidden md:block text-sm truncate">{t.album}</div>
              <div className="hidden md:block text-sm">2 days ago</div>
              <div className="text-right text-sm tabular-nums">{t.duration}</div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
