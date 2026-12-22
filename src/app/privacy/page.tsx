import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Ashritha Supermarket website privacy policy.",
};
export default function PrivacyPage() {
  return (
    <main className="bg-white">

      <section className="bg-[#102d25] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
            Legal Information
          </p>

          <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
            Privacy Policy
          </h1>

          <p className="mt-5 max-w-2xl leading-8 text-gray-300">
            Learn about the information associated with
            your use of the Ashritha Supermarket website.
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
              This Privacy Policy explains how the Ashritha
              Supermarket website handles information when
              visitors access and use its pages.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              2. Information Collection
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              The information collected depends on the
              features enabled on the website. Website
              analytics, hosting logs and third-party
              integrations should be disclosed here when used.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              3. Cookies and Tracking
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Any cookies, analytics technologies or
              third-party tracking services used by the
              website should be identified and explained.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              4. Data Security
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              Appropriate technical and organizational
              measures should be used to protect information
              processed through the website.
            </p>
          </article>

          <article>
            <h2 className="text-xl font-bold text-gray-900">
              5. Contact and Questions
            </h2>

            <p className="mt-4 leading-8 text-gray-600">
              For privacy-related questions, visitors can
              refer to the verified contact information
              published on the Contact page.
            </p>
          </article>

        </div>
      </section>

    </main>
  );
}
