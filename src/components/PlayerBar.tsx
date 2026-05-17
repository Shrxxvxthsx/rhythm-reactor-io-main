import {
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1,
  Heart, Volume2, VolumeX, Mic2, ListMusic, MonitorSpeaker, Maximize2,
} from "lucide-react";
import { player, usePlayer } from "@/lib/player-store";
import { Slider } from "@/components/ui/slider";

const fmt = (pct: number, dur: string) => {
  const [m, s] = dur.split(":").map(Number);
  const total = m * 60 + s;
  const cur = Math.floor((pct / 100) * total);
  const mm = Math.floor(cur / 60);
  const ss = (cur % 60).toString().padStart(2, "0");
  return `${mm}:${ss}`;
};

export function PlayerBar() {
  const s = usePlayer();
  const track = s.current;

  return (
    <footer className="h-[90px] shrink-0 bg-background border-t border-border px-4 grid grid-cols-3 items-center gap-4">
      {/* Left: track */}
      <div className="flex items-center gap-3 min-w-0">
        {track ? (
          <>
            <img
              src={track.cover}
              alt=""
              className="h-14 w-14 rounded object-cover shrink-0"
            />
            <div className="min-w-0">
              <div className="text-sm text-foreground font-medium truncate">{track.title}</div>
              <div className="text-xs text-muted-foreground truncate hover:underline cursor-pointer">
                {track.artist}
              </div>
            </div>
            <button
              className="ml-3 text-muted-foreground hover:text-foreground hidden sm:block"
              aria-label="Save to liked songs"
            >
              <Heart className="h-4 w-4" />
            </button>
          </>
        ) : (
          <div className="text-sm text-muted-foreground">Select a song to play</div>
        )}
      </div>

      {/* Center: controls */}
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-4">
          <button
            onClick={() => player.toggleShuffle()}
            className={`hover:text-foreground transition-colors ${
              s.shuffle ? "text-primary" : "text-muted-foreground"
            }`}
            aria-label="Shuffle"
          >
            <Shuffle className="h-4 w-4" />
          </button>
          <button
            onClick={() => player.prev()}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Previous"
          >
            <SkipBack className="h-5 w-5" fill="currentColor" />
          </button>
          <button
            onClick={() => player.toggle()}
            className="h-9 w-9 rounded-full bg-foreground text-background flex items-center justify-center hover:scale-105 transition-transform"
            aria-label={s.isPlaying ? "Pause" : "Play"}
          >
            {s.isPlaying ? (
              <Pause className="h-5 w-5" fill="currentColor" />
            ) : (
              <Play className="h-5 w-5 ml-0.5" fill="currentColor" />
            )}
          </button>
          <button
            onClick={() => player.next()}
            className="text-muted-foreground hover:text-foreground"
            aria-label="Next"
          >
            <SkipForward className="h-5 w-5" fill="currentColor" />
          </button>
          <button
            onClick={() => player.cycleRepeat()}
            className={`hover:text-foreground transition-colors ${
              s.repeat !== "off" ? "text-primary" : "text-muted-foreground"
            }`}
            aria-label="Repeat"
          >
            {s.repeat === "one" ? <Repeat1 className="h-4 w-4" /> : <Repeat className="h-4 w-4" />}
          </button>
        </div>
        <div className="flex items-center gap-2 w-full max-w-[500px]">
          <span className="text-[11px] text-muted-foreground tabular-nums w-9 text-right">
            {track ? fmt(s.progress, track.duration) : "0:00"}
          </span>
          <Slider
            value={[s.progress]}
            max={100}
            step={0.5}
            onValueChange={(v) => player.setProgress(v[0])}
            className="flex-1"
          />
          <span className="text-[11px] text-muted-foreground tabular-nums w-9">
            {track?.duration ?? "0:00"}
          </span>
        </div>
      </div>

      {/* Right: extras */}
      <div className="flex items-center justify-end gap-3 text-muted-foreground">
        <button className="hover:text-foreground hidden lg:inline" aria-label="Lyrics">
          <Mic2 className="h-4 w-4" />
        </button>
        <button className="hover:text-foreground hidden lg:inline" aria-label="Queue">
          <ListMusic className="h-4 w-4" />
        </button>
        <button className="hover:text-foreground hidden md:inline" aria-label="Devices">
          <MonitorSpeaker className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-2 w-32">
          {s.volume === 0 ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
          <Slider
            value={[s.volume]}
            max={100}
            step={1}
            onValueChange={(v) => player.setVolume(v[0])}
            className="flex-1"
          />
        </div>
        <button className="hover:text-foreground hidden md:inline" aria-label="Full screen">
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>
    </footer>
  );
}
