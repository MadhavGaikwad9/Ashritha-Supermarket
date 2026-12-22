"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import StoreCard from "@/components/shared/StoreCard";
import { filterStores } from "@/lib/stores";
import type { Store } from "@/types/store";

type StoreDirectoryProps = {
  stores: Store[];
};

export default function StoreDirectory({ stores }: StoreDirectoryProps) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState("all");
  const areas = useMemo(
    () => Array.from(new Set(stores.map((store) => store.area))).sort(),
    [stores],
  );
  const filteredStores = useMemo(
    () => filterStores(stores, query, area),
    [stores, query, area],
  );

  return (
    <div className="mt-10">
      <div className="grid gap-4 rounded-2xl border border-[#E8E8E1] bg-white p-5 md:grid-cols-[1fr_240px]">
        <div>
          <label htmlFor="store-search" className="mb-2 block text-sm font-bold text-ink">
            Search by store name or area
          </label>
          <div className="relative">
            <Search
              size={18}
              aria-hidden="true"
              className="absolute left-4 top-1/2 -translate-y-1/2 text-leaf"
            />
            <input
              id="store-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try Demo Market or Sample Area"
              className="min-h-11 w-full rounded-lg border border-[#D8DED7] bg-white py-3 pl-11 pr-4 text-base text-ink"
            />
          </div>
        </div>

        <div>
          <label htmlFor="store-area" className="mb-2 block text-sm font-bold text-ink">
            Filter by area
          </label>
          <select
            id="store-area"
            value={area}
            onChange={(event) => setArea(event.target.value)}
            className="min-h-11 w-full rounded-lg border border-[#D8DED7] bg-white px-4 py-3 text-base text-ink"
          >
            <option value="all">All areas</option>
            {areas.map((storeArea) => (
              <option key={storeArea} value={storeArea}>
                {storeArea}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-5 text-sm font-medium text-gray-700" aria-live="polite">
        {filteredStores.length} {filteredStores.length === 1 ? "store" : "stores"} found
      </p>

      {filteredStores.length > 0 ? (
        <div className="mt-5 grid gap-6 md:grid-cols-2">
          {filteredStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-2xl border border-dashed border-[#B9C2BA] bg-white px-6 py-12 text-center">
          <h2 className="text-xl font-bold text-ink">No matching stores</h2>
          <p className="mt-3 text-base text-gray-600">
            Try a different store name or area, or clear the area filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setArea("all");
            }}
            className="mt-5 min-h-11 rounded-lg bg-leaf px-5 py-3 text-sm font-bold text-white"
          >
            Clear search
          </button>
        </div>
      )}
    </div>
  );
}
