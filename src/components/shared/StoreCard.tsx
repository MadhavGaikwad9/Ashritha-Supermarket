import type { Store } from "@/types/store";

type StoreCardProps = {
  store: Store;
};

export default function StoreCard({
  store,
}: StoreCardProps) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg">

      {store.isSample && (
        <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
          Fictional Sample Store
        </span>
      )}

      <h3 className="mt-4 font-heading text-xl font-bold text-ink">
        {store.name}
      </h3>

      <p className="mt-2 text-sm font-medium text-leaf">
        {store.area}
      </p>

      <p className="mt-3 text-sm leading-6 text-gray-600">
        {store.description}
      </p>

    </article>
  );
}