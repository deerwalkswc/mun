
type LeaderProps = {
  name: string;
  position: string;
  initials: string;
};

function Leader({ name, position, initials }: LeaderProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-[#B3E5FC] bg-white p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#EAF6FF]">
        <svg
          viewBox="0 0 100 100"
          className="h-20 w-20"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Avatar placeholder"
        >
          <circle cx="50" cy="34" r="19" fill="#1E63D6" />
          <path
            d="M15 92c2-23 16-36 35-36s33 13 35 36"
            fill="#04306B"
          />
        </svg>
      </div>

      <h3 className="mb-2 text-xl font-bold text-[#0B2E6B]">
        {name}
      </h3>

      <p className="text-sm font-semibold uppercase tracking-wider text-[#1E63D6]">
        {position}
      </p>

      <p className="mt-4 text-xs text-slate-400">
        {initials}
      </p>
    </article>
  );
}

export default function Leadership() {
  return (
    <section className="bg-white px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#1E63D6]">
          THE PEOPLE BEHIND THE LEGACY
        </p>

        <h2 className="mb-4 text-3xl font-bold text-[#0B2E6B] md:text-4xl">
          Secretariat Leadership
        </h2>

        <p className="mb-10 max-w-2xl leading-7 text-slate-600">
          Meet the student leaders who help shape the vision,
          direction, and experience of DeerMUN.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Leader
            name="Add leader name"
            position="Secretary General"
            initials="SG"
          />

          <Leader
            name="Add leader name"
            position="Deputy Secretary General"
            initials="DSG"
          />

          <Leader
            name="Add leader name"
            position="Add position"
            initials="MUN"
          />
        </div>
      </div>
    </section>
  );
}
