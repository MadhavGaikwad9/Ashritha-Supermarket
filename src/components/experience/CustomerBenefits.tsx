
const benefits = [
  {
    number: "01",
    title: "Easy to Explore",
    description:
      "Discover different product categories in an organized shopping environment.",
  },
  {
    number: "02",
    title: "For Everyday Needs",
    description:
      "Explore grocery, fresh produce and household essentials in one place.",
  },
  {
    number: "03",
    title: "A Welcoming Environment",
    description:
      "Enjoy a shopping experience designed to feel simple and comfortable.",
  },
];

export default function CustomerBenefits() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-700">
            Designed Around You
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            The little things make a big difference.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="rounded-2xl border border-gray-200 p-8 transition hover:border-green-300 hover:shadow-md"
            >
              <span className="text-sm font-bold text-green-700">
                {benefit.number}
              </span>

              <h3 className="mt-6 text-xl font-bold text-gray-900">
                {benefit.title}
              </h3>

              <p className="mt-4 leading-7 text-gray-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
