import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Draft static-site privacy disclosure for Ashritha Supermarket.",
};
export default function PrivacyPage() {
  return (
    <div className="bg-white">

      <section className="bg-[#102d25] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
            Legal Information
          </p>

          <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-gray-300">
            Draft policy — this informational website is subject to final client approval.
          </p>

        </div>
      </section>

      <section className="px-6 py-16">
        <div className="mx-auto max-w-4xl space-y-12">

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              1. Introduction
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              This draft explains how the Ashritha Supermarket website
              handles information while remaining an informational,
              static website.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              2. Information Collection
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              The website does not collect or transmit personal information
              through forms or account features. It does not provide
              shopping-list, ordering or customer-registration services.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              3. Cookies and Tracking
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              The website is not configured to use shopping-list storage,
              browser local storage, analytics or tracking technologies.
              This disclosure must be rechecked after deployment if
              hosting analytics are enabled.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              4. Data Security
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Since no personal information is submitted through this
              website, no user profile or application database is maintained.
              Final security and data-handling language requires approval.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              5. Contact and Questions
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              For privacy-related questions, refer to the Contact page.
              Verified phone numbers and email addresses should appear
              there only after they are supplied and approved.
            </p>
          </article>

        </div>
      </section>

    </div>
  );
}
