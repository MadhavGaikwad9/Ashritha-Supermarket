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

      {store.address && (
        <p className="mt-4 text-sm leading-6 text-gray-700">
          <strong>Address:</strong> {store.address}
        </p>
      )}
      {store.openingHours && (
        <p className="mt-2 text-sm leading-6 text-gray-700">
          <strong>Opening hours:</strong> {store.openingHours}
        </p>
      )}
      {store.facilities && store.facilities.length > 0 && (
        <p className="mt-2 text-sm leading-6 text-gray-700">
          <strong>Facilities:</strong> {store.facilities.join(", ")}
        </p>
      )}
      {store.directionsUrl && (
        <a
          href={store.directionsUrl}
          className="mt-5 inline-flex min-h-11 items-center rounded-lg border border-leaf px-4 py-3 text-sm font-bold text-leaf"
        >
          Get directions
        </a>
      )}

    </article>
  );
}