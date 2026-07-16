// =============================================================
// Store data helpers
// -------------------------------------------------------------
// All store information comes from `src/data/stores.ts`.
// To add, edit, or remove stores, just open that file.
// =============================================================

import { STORES, COUNTRIES, type Store, type Country } from "@/data/stores";

export async function getCountries(): Promise<Country[]> {
  return COUNTRIES;
}

export async function getStores(): Promise<Store[]> {
  return STORES;
}

export async function getStore(id: string): Promise<Store | undefined> {
  return STORES.find((s) => s.id === id);
}

export async function getStoresByCountry(country: string): Promise<Store[]> {
  return STORES.filter((s) => s.country === country);
}
