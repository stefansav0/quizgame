import { NextResponse } from "next/server";

type CountryResponse = {
  name: {
    common: string;
  };
  cca2: string;
  flag: string;
};

const fallbackCountries = [
  { name: "India", code: "IN", flag: "🇮🇳" },
  { name: "United States", code: "US", flag: "🇺🇸" },
  { name: "United Kingdom", code: "GB", flag: "🇬🇧" },
  { name: "Bangladesh", code: "BD", flag: "🇧🇩" },
  { name: "Canada", code: "CA", flag: "🇨🇦" },
  { name: "Australia", code: "AU", flag: "🇦🇺" },
  { name: "Germany", code: "DE", flag: "🇩🇪" },
  { name: "France", code: "FR", flag: "🇫🇷" },
  { name: "Japan", code: "JP", flag: "🇯🇵" },
  { name: "Brazil", code: "BR", flag: "🇧🇷" },
  { name: "Spain", code: "ES", flag: "🇪🇸" },
  { name: "Other", code: "ZZ", flag: "🌎" },
];

export async function GET() {
  try {
    const response = await fetch(
      "https://restcountries.com/v3.1/all?fields=name,cca2,flag",
      {
        next: {
          revalidate: 86400,
        },
        signal: AbortSignal.timeout(8000),
      }
    );

    if (!response.ok) {
      throw new Error("Country API failed");
    }

    const data: CountryResponse[] = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("Invalid country response");
    }

    const countries = data
      .filter(
        (item) =>
          item.name?.common &&
          /^[A-Z]{2}$/.test(item.cca2)
      )
      .map((item) => ({
        name: item.name.common,
        code: item.cca2,
        flag: item.flag || "🌎",
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    if (!countries.length) {
      throw new Error("Empty country list");
    }

    return NextResponse.json(countries);
  } catch {
    return NextResponse.json(fallbackCountries);
  }
}