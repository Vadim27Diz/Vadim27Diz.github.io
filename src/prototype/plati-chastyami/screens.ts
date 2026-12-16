export const CANVAS_W = 390;
export const CANVAS_H = 844;

export type HotspotTarget =
  | { kind: "screen"; id: string }
  | { kind: "back" }
  | { kind: "external" }
  | { kind: "noop" };

export interface Hotspot {
  /** % of the 390×844 canvas */
  x: number;
  y: number;
  w: number;
  h: number;
  to: HotspotTarget;
  label: string;
}

export interface Screen {
  id: string;
  title: string;
  image: string;
  hotspots: Hotspot[];
}

const toScreen = (id: string): HotspotTarget => ({ kind: "screen", id });
const toBack = (): HotspotTarget => ({ kind: "back" });
const toNoop = (): HotspotTarget => ({ kind: "noop" });

export const screens: Record<string, Screen> = {
  "onboarding-1": {
    id: "onboarding-1",
    title: "Онбординг · Делись рассрочкой",
    image: "/images/plati-chastyami-prototype/onboarding-1.webp",
    hotspots: [
      { x: 30.77, y: 87.44, w: 31.03, h: 5.69, to: toScreen("main"), label: "Пропустить" },
      { x: 64.87, y: 87.2, w: 31.03, h: 6.16, to: toScreen("onboarding-2"), label: "Далее" },
    ],
  },
  "onboarding-2": {
    id: "onboarding-2",
    title: "Онбординг · Умный помощник",
    image: "/images/plati-chastyami-prototype/onboarding-2.webp",
    hotspots: [
      { x: 30.77, y: 87.44, w: 31.03, h: 5.69, to: toScreen("main"), label: "Пропустить" },
      { x: 64.87, y: 87.2, w: 31.03, h: 6.16, to: toScreen("onboarding-3"), label: "Далее" },
    ],
  },
  "onboarding-3": {
    id: "onboarding-3",
    title: "Онбординг · Заботимся о балансе",
    image: "/images/plati-chastyami-prototype/onboarding-3.webp",
    hotspots: [
      { x: 30.77, y: 87.68, w: 31.03, h: 5.69, to: toBack(), label: "Назад" },
      { x: 64.87, y: 87.68, w: 31.03, h: 5.69, to: toScreen("main"), label: "К покупкам" },
    ],
  },
  main: {
    id: "main",
    title: "Главная · Каталог",
    image: "/images/plati-chastyami-prototype/main.webp",
    hotspots: [
      { x: 4.1, y: 13.51, w: 20.51, h: 14.22, to: toScreen("story-axios"), label: "Сторис: AXIOS" },
      { x: 26.67, y: 13.51, w: 20.51, h: 14.22, to: toScreen("story-leto"), label: "Сторис: LETO" },
      { x: 49.23, y: 13.51, w: 20.51, h: 14.22, to: toScreen("story-ruster"), label: "Сторис: Ruster-23" },
      { x: 71.79, y: 13.51, w: 20.51, h: 14.22, to: toScreen("story-axios"), label: "Сторис" },
      { x: 4.1, y: 30.09, w: 89.74, h: 4.74, to: toScreen("search"), label: "Поиск" },
      { x: 4.1, y: 49.53, w: 43.85, h: 33.18, to: toScreen("product-shirt"), label: "Рубашка Back to school" },
      { x: 84.62, y: 76.5, w: 12.82, h: 5.92, to: toScreen("ai-chat"), label: "AI-помощник" },
      { x: 2.05, y: 85.07, w: 23.59, h: 8.53, to: toNoop(), label: "Каталог (текущий раздел)" },
      { x: 25.64, y: 85.07, w: 23.59, h: 8.53, to: toScreen("wishlist"), label: "Вишлист" },
      { x: 49.23, y: 85.07, w: 23.59, h: 8.53, to: toScreen("scan"), label: "Сканер" },
      { x: 72.82, y: 85.07, w: 23.59, h: 8.53, to: toScreen("payment"), label: "Покупки" },
    ],
  },
};
