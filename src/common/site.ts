const configuredAppUrl = import.meta.env.PUBLIC_APP_URL || "https://app.tagihin.my.id";
const appUrl = new URL(configuredAppUrl);

if (!["https:", "http:"].includes(appUrl.protocol)) {
  throw new Error("PUBLIC_APP_URL harus berupa URL HTTP atau HTTPS.");
}

export const site = {
  landingUrl: "https://tagihin.my.id",
  appUrl: appUrl.href.replace(/\/$/, ""),
  loginUrl: new URL("/email-password", appUrl).href,
  privacyUrl: new URL("/kebijakan-privasi", appUrl).href,
};

export const navigation = [
  { href: "#fitur", label: "Fitur" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#tampilan-aplikasi", label: "Tampilan Aplikasi" },
  { href: "#faq", label: "FAQ" },
];

