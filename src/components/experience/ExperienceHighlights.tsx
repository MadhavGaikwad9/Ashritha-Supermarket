
import {
  ShoppingBasket,
  Leaf,
  HeartHandshake,
  Sparkles,
} from "lucide-react";

const highlights = [
  {
    icon: Leaf,
    title: "Fresh Selection",
    description:
      "Explore carefully selected fruits, vegetables and everyday essentials.",
  },
  {
    icon: ShoppingBasket,
    title: "Everyday Convenience",
    description:
      "Find your daily shopping needs together in one convenient place.",
  },
  {
    icon: HeartHandshake,
    title: "Customer First",
    description:
      "Enjoy a friendly and welcoming shopping environment.",
  },
  {
    icon: Sparkles,
    title: "Quality Focus",
    description:
      "Discover products selected with quality and value in mind.",
  },
];

export default function ExperienceHighlights() {
  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-700">
            Why Shop With Us
          </p>

          <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
            Shopping made more enjoyable
          </h2>

          <p className="mt-4 leading-7 text-gray-600">
            A convenient shopping experience with attention to the things
            that matter in everyday life.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-800">
                  <Icon size={27} />
                </div>

                <h3 className="mb-3 text-xl font-semibold text-gray-900">
                  {item.title}
                </h3>

                <p className="text-sm leading-7 text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
