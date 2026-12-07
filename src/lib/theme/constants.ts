export type AppThemeId = "mint" | "peach" | "midnight";

export type AppThemeMeta = {
  id: AppThemeId;
  label: string;
  shortLabel: string;
  swatch: string;
  ring: string;
  description: string;
};

export const APP_THEMES: readonly AppThemeMeta[] = [
  {
    id: "mint",
    label: "Mint Glass",
    shortLabel: "Mint",
    swatch: "linear-gradient(135deg, #a7f3d0 0%, #0e9f6e 100%)",
    ring: "#0e9f6e",
    description: "Segar, bersih, dan menenangkan mata",
  },
  {
    id: "peach",
    label: "Peach Cream",
    shortLabel: "Peach",
    swatch: "linear-gradient(135deg, #fed7aa 0%, #df6339 100%)",
    ring: "#df6339",
    description: "Hangat, ceria, dan lembut seperti pastel",
  },
  {
    id: "midnight",
    label: "Aurora Night",
    shortLabel: "Aurora",
    swatch: "linear-gradient(135deg, #1e293b 0%, #14b88a 100%)",
    ring: "#14b88a",
    description: "Mode gelap kaca mewah, nyaman malam hari",
  },
] as const;

export const ANIMOJI_AVATARS = [
  "/assets/figma/animoji-1.png",
  "/assets/figma/animoji-2.png",
  "/assets/figma/animoji-3.png",
  "/assets/figma/animoji-4.png",
  "/assets/figma/animoji-5.png",
  "/assets/figma/animoji-6.png",
] as const;
