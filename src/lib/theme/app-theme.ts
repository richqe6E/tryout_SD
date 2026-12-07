"use client";

import { useCallback, useSyncExternalStore } from "react";
import { ANIMOJI_AVATARS, APP_THEMES, type AppThemeId, type AppThemeMeta } from "./constants";

export { ANIMOJI_AVATARS, APP_THEMES, type AppThemeId, type AppThemeMeta };

export const THEME_STORAGE_KEY = "latihansoalyuk:theme";
export const AVATAR_STORAGE_KEY = "latihansoalyuk:avatar";
const THEME_EVENT = "latihansoalyuk:theme-change";
const AVATAR_EVENT = "latihansoalyuk:avatar-change";

function isAppThemeId(value: string | null): value is AppThemeId {
  return value === "mint" || value === "peach" || value === "midnight";
}

function readTheme(): AppThemeId {
  if (typeof window === "undefined") return "mint";
  const attr = document.documentElement.dataset.appTheme ?? null;
  if (isAppThemeId(attr)) return attr;
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return isAppThemeId(saved) ? saved : "mint";
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

export function applyAppTheme(theme: AppThemeId) {
  if (typeof window === "undefined") return;
  document.documentElement.dataset.appTheme = theme;
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function useAppTheme(): [AppThemeId, (next: AppThemeId) => void] {
  const theme = useSyncExternalStore<AppThemeId>(subscribeTheme, readTheme, () => "mint");
  const setTheme = useCallback((next: AppThemeId) => {
    applyAppTheme(next);
  }, []);
  return [theme, setTheme];
}

function readAvatarIndex(): number {
  if (typeof window === "undefined") return 0;
  const raw = Number(window.localStorage.getItem(AVATAR_STORAGE_KEY));
  return Number.isInteger(raw) && raw >= 0 && raw < ANIMOJI_AVATARS.length ? raw : 0;
}

function subscribeAvatar(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(AVATAR_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AVATAR_EVENT, callback);
  };
}

export function useStudentAvatar(): {
  index: number;
  src: string;
  setIndex: (next: number) => void;
} {
  const index = useSyncExternalStore(subscribeAvatar, readAvatarIndex, () => 0);
  const setIndex = useCallback((next: number) => {
    if (typeof window === "undefined") return;
    const safe = ((next % ANIMOJI_AVATARS.length) + ANIMOJI_AVATARS.length) % ANIMOJI_AVATARS.length;
    window.localStorage.setItem(AVATAR_STORAGE_KEY, String(safe));
    window.dispatchEvent(new Event(AVATAR_EVENT));
  }, []);
  return { index, src: ANIMOJI_AVATARS[index] ?? ANIMOJI_AVATARS[0], setIndex };
}
