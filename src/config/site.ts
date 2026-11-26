export const siteConfig = {
  name: "Étudist",
  description:
    "Étudist is an iPad practice companion for classical pianists. It breaks a score into technical patterns, ranks passages by difficulty, and pairs each one with a focused étude.",
  testFlightUrl: "https://testflight.apple.com/join/WkKPv51Q",
  appStoreUrl: null as string | null,
  supportEmail: "etudist.app@gmail.com",
  instagramUrl: "https://www.instagram.com/etudist.app/",
};

export const navItems = [
  { href: "/#overview", label: "Overview" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/#support", label: "Support" },
] as const;

export function getAppUrl() {
  return siteConfig.appStoreUrl ?? siteConfig.testFlightUrl;
}
