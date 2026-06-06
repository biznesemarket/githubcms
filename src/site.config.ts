// eslint-disable-next-line @typescript-eslint/no-explicit-any
// Vite's ImportMeta interface only exposes known VITE_* vars via ImportMetaEnv.
// `as any` gives us dynamic access to arbitrary env keys (SSR + browser compat).
const viteEnv = (typeof import.meta !== "undefined" ? (import.meta as any).env : undefined) as Record<string, string> | undefined;
function env(key: string, fallback: string): string {
  if (viteEnv?.[key]) return viteEnv[key];
  if (typeof process !== "undefined" && process.env[key]) return process.env[key];
  return fallback;
}
const currentLocale = viteEnv?.VITE_LOCALE ?? (typeof process !== "undefined" ? process.env.VITE_LOCALE : undefined) ?? "ru";
const isRu = currentLocale === "ru";
const currentEdition = viteEnv?.VITE_EDITION ?? (typeof process !== "undefined" ? process.env.VITE_EDITION : undefined) ?? "free";
const isPro = currentEdition === "pro";
const isFree = !isPro;

export const siteConfig = {
  // Core — site identity
  name: isRu ? "Мой Сайт" : "My Site",
  description: isRu
    ? "Статический сайт. Markdown → JSON-LD → деплой."
    : "Static site. Markdown → JSON-LD → deploy.",
  url: viteEnv?.VITE_SITE_URL || (typeof process !== "undefined" ? process.env.VITE_SITE_URL : undefined) || (typeof process !== "undefined" ? process.env.SITE_URL : undefined) || "https://example.com",
  defaultImage: "https://pixinlink.ru/1200x630/абстрактный-фон-сайта",
  locale: currentLocale,
  edition: currentEdition,
  isPro,
  isFree,

  // Language domains for switch links — derived from VITE_SITE_URL by swapping .com ↔ .ru
  ruDomain: viteEnv?.VITE_RU_DOMAIN || (viteEnv?.VITE_SITE_URL ? viteEnv.VITE_SITE_URL : "https://example.com"),
  enDomain: viteEnv?.VITE_EN_DOMAIN || (viteEnv?.VITE_SITE_URL ? viteEnv.VITE_SITE_URL : "https://example.com"),

  // Payment — terminal key injected at build time via window.TINKOFF_TERMINAL_KEY
  // ⚠️ SECURITY: do NOT use VITE_ prefix for payment credentials.
  // The key is read from process.env at SSR time and injected into HTML via build-locale.mjs.
  // Client-side uses window.TINKOFF_TERMINAL_KEY (set by injected <script> tag).
  tinkoffTerminalKey: (typeof window !== "undefined" ? (window as any).TINKOFF_TERMINAL_KEY : "") || process.env.TINKOFF_TERMINAL_KEY || "",

  // Organization (JSON-LD — overridable via env vars, else defaults)
  // ⚠️ СИНХРОНИЗАЦИЯ: эти же значения дублируются в scripts/inject-seo.mjs → buildOrgJsonLd().
  // При изменении организации — обновляй ОБА файла, иначе JSON-LD на продакшене будет с неверными данными.
  orgType: "Organization",
  orgName: env("ORG_NAME", "[Название организации]"),
  orgLegalName: env("ORG_LEGAL_NAME", "[Юридическое название]"),
  logoUrl: "/images/logo-200x40.png",
  foundingDate: "2025",
  inn: env("ORG_INN", "[ИНН]"),
  kpp: env("ORG_KPP", "[КПП]"),
  addressLegal: env("ORG_ADDRESS", "[Адрес организации]"),

  // Contacts (JSON-LD ContactPoint)
  phone1: env("ORG_PHONE", "[Телефон]"),
  email1: env("ORG_EMAIL", "[Email]"),

  // Local Business (from site-setup.txt Section 7.5)
  stores: [] as {
    name: string;
    storeType?: string;
    address: string;
    lat?: string;
    lng?: string;
    phone?: string;
    hours?: string;
    image?: string;
  }[],
  priceRange: env("ORG_PRICE_RANGE", "[Ценовой диапазон]"),
  currenciesAccepted: env("ORG_CURRENCY", "RUB"),
  paymentAccepted: env("ORG_PAYMENT", "Online"),
  areaServed: env("ORG_AREA_SERVED", "[Регион обслуживания]"),

  // Social links (JSON-LD sameAs)
  socialLinks: [] as string[],
};
