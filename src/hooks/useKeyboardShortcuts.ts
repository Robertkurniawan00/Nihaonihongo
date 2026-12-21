import { useEffect } from "react";

interface UseKeyboardShortcutsOptions {
  onToggleCommandPalette: () => void;
  onOpenCommandPalette: () => void;
  onToggleShortcuts: () => void;
  onToggleTheme: () => void;
  onEscape: () => void;
}

/**
 * Registers global workspace keyboard shortcuts:
 * Ctrl/Cmd+K or / -> Command Palette, ? -> Shortcuts help,
 * T -> Toggle Dark/Paper theme, Escape -> Dismiss overlays.
 */
export function useKeyboardShortcuts({
  onToggleCommandPalette,
  onOpenCommandPalette,
  onToggleShortcuts,
  onToggleTheme,
  onEscape,
}: UseKeyboardShortcutsOptions) {
  useEffect(() => {
    const onKeyDown = (ev: KeyboardEvent) => {
      if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === "k") {
        ev.preventDefault();
        onToggleCommandPalette();
        return;
      }
      if (ev.key === "Escape") {
        onEscape();
        return;
      }
      const tag = (ev.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (ev.key === "/") {
        ev.preventDefault();
        onOpenCommandPalette();
      } else if (ev.key === "?") {
        ev.preventDefault();
        onToggleShortcuts();
      } else if (ev.key.toLowerCase() === "t" && !ev.ctrlKey && !ev.metaKey && !ev.altKey) {
        ev.preventDefault();
        onToggleTheme();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    onToggleCommandPalette,
    onOpenCommandPalette,
    onToggleShortcuts,
    onToggleTheme,
    onEscape,
  ]);
}
