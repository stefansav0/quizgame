export const languages = [
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "te", name: "Telugu", native: "తెలుగు" },
  { code: "mr", name: "Marathi", native: "मराठी" },
  { code: "es", name: "Spanish", native: "Español" },
  { code: "fr", name: "French", native: "Français" },
  { code: "pt", name: "Portuguese", native: "Português" },
  { code: "de", name: "German", native: "Deutsch" },
  { code: "ja", name: "Japanese", native: "日本語" },

  {
    code: "zh-CN",
    name: "Chinese (Mandarin)",
    native: "简体中文",
  },

  {
    code: "zh-TW",
    name: "Traditional Chinese",
    native: "繁體中文",
  },
] as const;

export type Language =
  (typeof languages)[number]["code"];

export type Country = {
  name: string;
  code: string;
  flag: string;
};

export const countryLanguages: Record<string, Language[]> = {
  IN: ["hi", "en", "bn", "ta", "te", "mr"],

  US: ["en", "es"],
  GB: ["en"],
  AU: ["en"],
  NZ: ["en"],
  CA: ["en", "fr"],

  BD: ["bn", "en"],
  LK: ["ta", "en"],

  FR: ["fr", "en"],
  DE: ["de", "en"],
  ES: ["es", "en"],
  PT: ["pt", "en"],

  BR: ["pt", "en"],
  MX: ["es", "en"],
  AR: ["es", "en"],
  CL: ["es", "en"],
  CO: ["es", "en"],
  PE: ["es", "en"],
  VE: ["es", "en"],

  JP: ["ja", "en"],
  CN: ["zh-CN", "en"],
  TW: ["zh-TW", "en"],
  HK: ["zh-TW", "en"],

  SG: ["en", "zh-CN", "ta"],

  AE: ["en", "hi"],
  SA: ["en", "hi"],

  CH: ["de", "fr", "en"],
  AT: ["de", "en"],
  BE: ["fr", "de", "en"],
};

export function getCountryLanguage(
  code: string
): Language {
  return countryLanguages[code]?.[0] ?? "en";
}

export function isRTL(language: string): boolean {
  return ["ar", "ur", "fa", "he"].includes(language);
}