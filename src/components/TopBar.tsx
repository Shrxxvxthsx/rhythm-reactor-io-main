import { ChevronLeft, ChevronRight, Bell } from "lucide-react";
import { useRouter } from "@tanstack/react-router";

export function TopBar({ children }: { children?: React.ReactNode }) {
  const router = useRouter();
  return (
    <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-3 bg-background/60 backdrop-blur-md">
      <div className="flex items-center gap-2">
        <button
          onClick={() => router.history.back()}
          className="h-8 w-8 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-foreground"
          aria-label="Back"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => router.history.forward()}
          className="h-8 w-8 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-foreground"
          aria-label="Forward"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        {children}
      </div>
      <div className="flex items-center gap-3">
        <button className="h-8 w-8 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-foreground">
          <Bell className="h-4 w-4" />
        </button>
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
          U
        </div>
      </div>
    </div>
  );
}
