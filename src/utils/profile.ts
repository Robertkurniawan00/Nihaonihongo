export interface StudyProfile {
  id: string;
  name: string;
  focus: "ALL" | "JLPT" | "HSK";
}

const ACTIVE_PROFILE_KEY = "nihaonihongo_active_profile_v1";
const PROFILES_LIST_KEY = "nihaonihongo_profiles_v1";

const DEFAULT_PROFILES: StudyProfile[] = [
  { id: "default", name: "Primary", focus: "ALL" },
  { id: "jlpt_track", name: "JLPT Track", focus: "JLPT" },
  { id: "hsk_track", name: "HSK Track", focus: "HSK" },
];

export function loadProfiles(): StudyProfile[] {
  try {
    if (typeof localStorage === "undefined") return [...DEFAULT_PROFILES];
    const raw = localStorage.getItem(PROFILES_LIST_KEY);
    if (!raw) return [...DEFAULT_PROFILES];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return [...DEFAULT_PROFILES];
    const valid = parsed.filter(
      (p): p is StudyProfile =>
        p &&
        typeof p.id === "string" &&
        p.id.trim().length > 0 &&
        typeof p.name === "string" &&
        p.name.trim().length > 0
    );
    return valid.length > 0 ? valid : [...DEFAULT_PROFILES];
  } catch {
    return [...DEFAULT_PROFILES];
  }
}

export function loadActiveProfileId(): string {
  try {
    if (typeof localStorage === "undefined") return "default";
    const id = localStorage.getItem(ACTIVE_PROFILE_KEY);
    return id && id.trim().length > 0 ? id.trim() : "default";
  } catch {
    return "default";
  }
}

export function saveActiveProfileId(id: string): void {
  try {
    if (typeof localStorage === "undefined") return;
    localStorage.setItem(ACTIVE_PROFILE_KEY, id.trim() || "default");
  } catch {
    // ignore storage errors
  }
}

/**
 * Prefixes localStorage keys for secondary profiles while keeping "default"
 * unprefixed for 100% backwards compatibility with existing user data.
 */
export function resolveProfileKey(baseKey: string, profileId: string = loadActiveProfileId()): string {
  if (!profileId || profileId === "default") return baseKey;
  return `p_${profileId}__${baseKey}`;
}
