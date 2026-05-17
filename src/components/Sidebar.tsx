import { Link, useLocation } from "@tanstack/react-router";
import { Home, Search, Library, Plus, Heart, Music2 } from "lucide-react";
import { playlists } from "@/lib/music-data";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/search", label: "Search", icon: Search },
];

export function Sidebar() {
  const location = useLocation();
  const pathname = location.pathname;

  return (
    <aside className="hidden md:flex h-full w-[260px] shrink-0 flex-col gap-2 p-2 bg-background">
      {/* Brand + main nav */}
      <div className="rounded-lg bg-sidebar p-4">
        <Link to="/" className="flex items-center gap-2 mb-6">
          <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
            <Music2 className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">Wavefly</span>
        </Link>
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-4 px-3 py-2 rounded-md text-sm font-bold transition-colors ${
                  active
                    ? "text-foreground bg-elevated-hover"
                    : "text-sidebar-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-6 w-6" strokeWidth={active ? 2.5 : 2} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Library */}
      <div className="flex-1 rounded-lg bg-sidebar p-2 flex flex-col min-h-0">
        <div className="flex items-center justify-between px-3 py-2">
          <button className="flex items-center gap-3 text-sm font-bold text-sidebar-foreground hover:text-foreground">
            <Library className="h-6 w-6" />
            Your Library
          </button>
          <button
            className="h-8 w-8 rounded-full flex items-center justify-center text-sidebar-foreground hover:text-foreground hover:bg-elevated-hover"
            aria-label="Create playlist"
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>

        <div className="flex gap-2 px-2 py-2">
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-elevated text-foreground">
            Playlists
          </span>
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-elevated text-sidebar-foreground hover:bg-elevated-hover cursor-pointer">
            Albums
          </span>
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-elevated text-sidebar-foreground hover:bg-elevated-hover cursor-pointer">
            Artists
          </span>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-thin px-1">
          {/* Liked songs pinned */}
          <Link
            to="/playlist/$id"
            params={{ id: "daily-mix-1" }}
            className="flex items-center gap-3 p-2 rounded-md hover:bg-elevated-hover group"
          >
            <div className="h-12 w-12 rounded-md bg-gradient-to-br from-indigo-600 to-sky-300 flex items-center justify-center shrink-0">
              <Heart className="h-5 w-5 text-white" fill="white" />
            </div>
            <div className="min-w-0">
              <div className="text-sm text-foreground font-medium truncate">Liked Songs</div>
              <div className="text-xs text-muted-foreground truncate">Playlist • 247 songs</div>
            </div>
          </Link>

          {playlists.map((pl) => {
            const active = pathname === `/playlist/${pl.id}`;
            return (
              <Link
                key={pl.id}
                to="/playlist/$id"
                params={{ id: pl.id }}
                className={`flex items-center gap-3 p-2 rounded-md hover:bg-elevated-hover ${
                  active ? "bg-elevated-hover" : ""
                }`}
              >
                <img
                  src={pl.cover}
                  alt=""
                  loading="lazy"
                  className="h-12 w-12 rounded-md object-cover shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-sm text-foreground font-medium truncate">{pl.title}</div>
                  <div className="text-xs text-muted-foreground truncate">
                    Playlist • {pl.owner}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
