import { describe, expect, it } from "vitest";
import { filterStores } from "./stores";
import type { Store } from "@/types/store";

const stores: Store[] = [
  { id: "a", name: "Demo Market A", area: "Sample Area A", description: "", isSample: true },
  { id: "b", name: "Demo Market B", area: "Sample Area B", description: "", isSample: true },
];

describe("filterStores", () => {
  it("searches by store name", () => {
    expect(filterStores(stores, "Market B", "all").map((store) => store.id)).toEqual(["b"]);
  });

  it("searches by area", () => {
    expect(filterStores(stores, "Sample Area A", "all").map((store) => store.id)).toEqual(["a"]);
  });

  it("filters by area and handles no matches", () => {
    expect(filterStores(stores, "", "Sample Area B").map((store) => store.id)).toEqual(["b"]);
    expect(filterStores(stores, "missing", "all")).toEqual([]);
  });
});
