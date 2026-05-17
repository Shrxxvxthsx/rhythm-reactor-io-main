export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  cover: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  cover: string;
  tracks: Track[];
  owner: string;
  gradient: string;
}

const covers = [
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1520637836862-4d197d17c55a?w=400&h=400&fit=crop",
  "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=400&h=400&fit=crop",
];

const trackPool: Omit<Track, "id" | "cover">[] = [
  { title: "Midnight Drive", artist: "Lunar Echo", album: "Neon Skyline", duration: "3:42" },
  { title: "Velvet Hours", artist: "Marlowe Reid", album: "Soft Static", duration: "4:18" },
  { title: "Paper Planes", artist: "The Halcyons", album: "Window Seat", duration: "2:56" },
  { title: "Glass Garden", artist: "Iris Bloom", album: "Bloomwave", duration: "3:31" },
  { title: "Saltwater", artist: "Coast Atlas", album: "Tidepool", duration: "4:02" },
  { title: "Static Bloom", artist: "Pale Horizon", album: "Wireframe", duration: "3:15" },
  { title: "Cobalt", artist: "Nilo Vega", album: "Deep Field", duration: "5:11" },
  { title: "Backroads", artist: "Juniper Hale", album: "Slow West", duration: "3:48" },
  { title: "Sunshower", artist: "Kite & Kin", album: "Open Window", duration: "3:22" },
  { title: "After Hours", artist: "Ozone Club", album: "Late Set", duration: "4:44" },
  { title: "Soft Machine", artist: "Echo Park", album: "Drift", duration: "3:58" },
  { title: "Goldfish", artist: "Marina Tide", album: "Aquatic", duration: "3:07" },
];

const buildTracks = (offset = 0, count = 8): Track[] =>
  Array.from({ length: count }, (_, i) => {
    const t = trackPool[(offset + i) % trackPool.length];
    return { ...t, id: `${offset}-${i}`, cover: covers[(offset + i) % covers.length] };
  });

export const playlists: Playlist[] = [
  {
    id: "daily-mix-1",
    title: "Daily Mix 1",
    description: "Lunar Echo, Marlowe Reid, The Halcyons and more",
    cover: covers[0],
    tracks: buildTracks(0, 10),
    owner: "Made for you",
    gradient: "from-violet-700 to-fuchsia-900",
  },
  {
    id: "discover-weekly",
    title: "Discover Weekly",
    description: "Your weekly mixtape of fresh music. Updated every Monday.",
    cover: covers[1],
    tracks: buildTracks(2, 12),
    owner: "Spotify",
    gradient: "from-emerald-600 to-teal-900",
  },
  {
    id: "release-radar",
    title: "Release Radar",
    description: "Catch all the latest from artists you follow.",
    cover: covers[2],
    tracks: buildTracks(4, 9),
    owner: "Spotify",
    gradient: "from-orange-500 to-rose-900",
  },
  {
    id: "chill-vibes",
    title: "Chill Vibes",
    description: "Kick back to the best new and recent chill hits.",
    cover: covers[3],
    tracks: buildTracks(1, 11),
    owner: "Spotify",
    gradient: "from-sky-600 to-indigo-900",
  },
  {
    id: "focus-flow",
    title: "Focus Flow",
    description: "Up-tempo instrumental hip hop beats.",
    cover: covers[4],
    tracks: buildTracks(3, 10),
    owner: "Spotify",
    gradient: "from-amber-600 to-stone-900",
  },
  {
    id: "indie-pop",
    title: "Indie Pop",
    description: "New and approved indie pop. Cover: Iris Bloom",
    cover: covers[5],
    tracks: buildTracks(5, 8),
    owner: "Spotify",
    gradient: "from-pink-600 to-purple-900",
  },
  {
    id: "deep-house",
    title: "Deep House Relax",
    description: "Smooth deep house grooves for any moment.",
    cover: covers[6],
    tracks: buildTracks(6, 9),
    owner: "Spotify",
    gradient: "from-teal-600 to-emerald-900",
  },
  {
    id: "late-night",
    title: "Late Night Jazz",
    description: "Smoky club jazz for late hours.",
    cover: covers[7],
    tracks: buildTracks(7, 10),
    owner: "Spotify",
    gradient: "from-yellow-700 to-red-950",
  },
  {
    id: "road-trip",
    title: "Road Trip",
    description: "Big sing-alongs and feel-good anthems.",
    cover: covers[8],
    tracks: buildTracks(8, 12),
    owner: "Spotify",
    gradient: "from-red-600 to-orange-900",
  },
  {
    id: "rainy-day",
    title: "Rainy Day",
    description: "Mellow tracks for grey mornings.",
    cover: covers[9],
    tracks: buildTracks(9, 8),
    owner: "Spotify",
    gradient: "from-slate-600 to-zinc-900",
  },
];

export const recentlyPlayed = playlists.slice(0, 6);
export const madeForYou = playlists.slice(0, 5);
export const popularAlbums = playlists.slice(4, 10);

export const getPlaylist = (id: string) => playlists.find((p) => p.id === id);
