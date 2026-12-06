import Link from "next/link";

export default function RegisterSuccess() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#E8F4FC] px-4 py-24">
      <div className="w-full max-w-md rounded-2xl border border-[#D6E4F0] bg-white px-6 py-10 text-center shadow-[0_0.75rem_2rem_rgba(4,48,107,0.08)] sm:px-8">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-8 w-8"
            aria-hidden="true"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>

        <h1 className="mt-5 text-2xl font-bold tracking-tight text-[#0B2E6B]">
          Registration Successful
        </h1>

        <p className="mt-3 text-[0.9375rem] leading-relaxed text-[#5B7394]">
          Thanks for registering for MUN 4.0. Payment details and next steps
          will be sent to your email.
        </p>

        <Link
          href="/register"
          className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-gradient-to-t from-[#011D5A] to-[#023D95] px-6 text-sm font-bold text-white"
        >
          Back to Registration
        </Link>
      </div>
    </main>
  );
}
