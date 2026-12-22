import Link from "next/link";

import Container from "@/components/shared/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[65vh] flex-col items-center justify-center text-center">

      <p className="text-7xl font-bold text-green-800">
        404
      </p>

      <h1 className="mt-5 text-3xl font-bold text-green-950">
        Page Not Found
      </h1>

      <p className="mt-4 max-w-md text-gray-600">
        Sorry, the page you are looking for
        could not be found.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-lg bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-900"
      >
        Back to Home
      </Link>

    </Container>
  );
}