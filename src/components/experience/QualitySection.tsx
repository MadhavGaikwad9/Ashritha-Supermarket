
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const qualityPoints = [
  "A variety of everyday grocery essentials",
  "Fresh produce selections",
  "Products for different household needs",
  "A convenient shopping destination",
];

export default function QualitySection() {
  return (
    <section className="bg-[#f5f8f3] px-6 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-14 md:grid-cols-2">

        {/* Everyday Freshness Image */}
        <div className="relative min-h-[360px] overflow-hidden rounded-3xl md:min-h-[450px]">
          <Image
            src="/images/experience/everyday.png"
            alt="Ashritha Supermarket fresh grocery basket"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Our Commitment Content */}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-green-700">
            Our Commitment
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            Everyday essentials, thoughtfully selected.
          </h2>

          <p className="mt-6 leading-8 text-gray-600">
            Ashritha Supermarket brings together a range of grocery and
            household products to make everyday shopping convenient.
          </p>

          <div className="mt-7 space-y-4">
            {qualityPoints.map((point) => (
              <div key={point} className="flex items-center gap-3">
                <CheckCircle2
                  className="shrink-0 text-green-700"
                  size={20}
                />
                <span className="text-gray-700">{point}</span>
              </div>
            ))}
          </div>

          <Link
            href="/departments"
            className="mt-9 inline-flex items-center gap-2 font-semibold text-green-800 hover:text-green-950"
          >
            Browse our departments
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
