import { useSyncExternalStore } from "react";
import type { Track } from "./music-data";

interface PlayerState {
  current: Track | null;
  isPlaying: boolean;
  queue: Track[];
  index: number;
  progress: number; // 0-100
  volume: number; // 0-100
  shuffle: boolean;
  repeat: "off" | "all" | "one";
}

let state: PlayerState = {
  current: null,
  isPlaying: false,
  queue: [],
  index: -1,
  progress: 30,
  volume: 70,
  shuffle: false,
  repeat: "off",
};

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

const setState = (patch: Partial<PlayerState>) => {
  state = { ...state, ...patch };
  notify();
};

export const player = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  get() {
    return state;
  },
  playTrack(track: Track, queue: Track[] = [track]) {
    const idx = queue.findIndex((t) => t.id === track.id);
    setState({
      current: track,
      queue,
      index: idx >= 0 ? idx : 0,
      isPlaying: true,
      progress: 0,
    });
  },
  toggle() {
    if (!state.current) return;
    setState({ isPlaying: !state.isPlaying });
  },
  next() {
    if (!state.queue.length) return;
    const next = (state.index + 1) % state.queue.length;
    setState({ index: next, current: state.queue[next], isPlaying: true, progress: 0 });
  },
  prev() {
    if (!state.queue.length) return;
    const prev = (state.index - 1 + state.queue.length) % state.queue.length;
    setState({ index: prev, current: state.queue[prev], isPlaying: true, progress: 0 });
  },
  setProgress(p: number) {
    setState({ progress: p });
  },
  setVolume(v: number) {
    setState({ volume: v });
  },
  toggleShuffle() {
    setState({ shuffle: !state.shuffle });
  },
  cycleRepeat() {
    const next: PlayerState["repeat"] =
      state.repeat === "off" ? "all" : state.repeat === "all" ? "one" : "off";
    setState({ repeat: next });
  },
};

export const usePlayer = () =>
  useSyncExternalStore(player.subscribe, player.get, player.get);

// Auto-advance progress when playing
if (typeof window !== "undefined") {
  setInterval(() => {
    if (state.isPlaying && state.current) {
      const next = state.progress + 0.4;
      if (next >= 100) {
        player.next();
      } else {
        setState({ progress: next });
      }
    }
  }, 500);
}
