
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-[#14583F] px-4 py-2 text-center text-sm text-white">
      <p>
        Freshness you can trust, quality you deserve.
        <Link
          href="/departments"
          className="ml-2 font-bold underline underline-offset-4"
        >
          Explore Departments
        </Link>
      </p>
    </div>
  );
}
