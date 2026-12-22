import type { Store } from "@/types/store";

export function filterStores(
  stores: Store[],
  query: string,
  area: string,
): Store[] {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedArea = area.trim().toLowerCase();

  return stores.filter((store) => {
    const matchesQuery =
      !normalizedQuery ||
      store.name.toLowerCase().includes(normalizedQuery) ||
      store.area.toLowerCase().includes(normalizedQuery);
    const matchesArea =
      !normalizedArea || normalizedArea === "all"
        ? true
        : store.area.toLowerCase() === normalizedArea;

    return matchesQuery && matchesArea;
  });
}
