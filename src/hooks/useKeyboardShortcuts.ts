import { useEffect } from "react";

interface UseKeyboardShortcutsOptions {
  onToggleCommandPalette: () => void;
  onOpenCommandPalette: () => void;
  onToggleShortcuts: () => void;
  onToggleTheme: () => void;
  onSelectTabByIndex?: (index: number) => void;
  onToggleDensity?: () => void;
  onToggleDictionary?: () => void;
  onEscape: () => void;
}

/**
 * Registers global workspace keyboard shortcuts:
 * Ctrl/Cmd+K or / -> Command Palette, ? -> Shortcuts help,
 * T -> Toggle Dark/Paper theme, Alt+1..9 -> Switch workspace tab,
 * Alt+D -> Toggle Compact/Comfortable density, Escape -> Dismiss overlays.
 */
export function useKeyboardShortcuts({
  onToggleCommandPalette,
  onOpenCommandPalette,
  onToggleShortcuts,
  onToggleTheme,
  onSelectTabByIndex,
  onToggleDensity,
  onToggleDictionary,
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
      if (ev.altKey && !ev.ctrlKey && !ev.metaKey) {
        if (/^[1-9]$/.test(ev.key) && onSelectTabByIndex) {
          ev.preventDefault();
          onSelectTabByIndex(Number(ev.key) - 1);
          return;
        }
        if (ev.key.toLowerCase() === "d" && onToggleDensity) {
          ev.preventDefault();
          onToggleDensity();
          return;
        }
        if (ev.key.toLowerCase() === "l" && onToggleDictionary) {
          ev.preventDefault();
          onToggleDictionary();
          return;
        }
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
    onSelectTabByIndex,
    onToggleDensity,
    onToggleDictionary,
    onEscape,
  ]);
}
