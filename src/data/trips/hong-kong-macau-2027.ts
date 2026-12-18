import type { UnplannedTrip } from "../types"

// Dates and places only; the days are not planned yet.

export const HONG_KONG_MACAU_2027: UnplannedTrip = {
  id: "hong-kong-macau-2027",
  title: { en: "Hong Kong & Macau, for Two", ja: "ふたりの香港・マカオ" },
  subtitle: {
    en: "Summer in Hong Kong, with a crossing to Macau",
    ja: "夏の香港と、海を渡ってマカオへ",
  },
  start: "2027-08-11",
  end: "2027-08-16",
  cityIds: ["hong-kong", "macau"],
}
