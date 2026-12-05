export type EditionImage = {
  src: string;
  alt: string;
};

export type EditionLeader = {
  name: string;
  role: string;
  badge: "SG" | "DSG";
  image: string;
};

export type EditionData = {
  title: string;
  editionLabel: string;
  description: string;
  date: string;
  committees: string;
  delegates: string;
  period: string;
  glimpsesCaption: string;
  leaders: EditionLeader[];
  gallery: EditionImage[];
};

type EditionCardProps = {
  edition: EditionData;
  editionNumber: number;
};

export default function EditionCard({
  edition,
  editionNumber,
}: EditionCardProps) {
  return (
    <div>
      <article className="relative grid overflow-hidden rounded-[0.75rem] border border-[#B3E5FC] bg-[linear-gradient(135deg,#FFFFFF_0%,#B3E5FC_100%)] px-4 py-5 shadow-[0_0.5rem_1.5rem_rgba(11,46,107,0.06)] sm:px-8 sm:py-[1.875rem] lg:min-h-[19.5rem] lg:grid-cols-[42%_58%]">
        <div className="flex flex-col justify-between gap-[1.5rem] lg:pr-[2rem]">
          <div>
            <p className="mb-[0.625rem] flex items-center gap-[0.5rem] text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-[#0B2E6B]">
              <span className="h-[0.5rem] w-[0.5rem] rounded-full bg-[#39BDF5]" />
              {edition.editionLabel}
            </p>

            <h2 className="text-[clamp(1.5rem,5vw,1.875rem)] font-bold leading-[1.1] tracking-[-0.04em] text-[#0B2E6B]">
              {edition.title}
            </h2>

            <p className="mt-[0.625rem] max-w-[25rem] text-[0.875rem] leading-[1.5] text-[#526B87]">
              {edition.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-y-4 border-t border-[#C9DFF2] pt-[1rem] sm:grid-cols-3">
            <div>
              <dt className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#1E63D6]">
                Date
              </dt>
              <dd className="mt-[0.25rem] text-[0.75rem] font-medium text-[#0B2E6B]">
                {edition.date}
              </dd>
            </div>
            <div className="border-l border-[#C9DFF2] pl-[1rem]">
              <dt className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#1E63D6]">
                Committees
              </dt>
              <dd className="mt-[0.25rem] text-[0.75rem] font-medium text-[#0B2E6B]">
                {edition.committees}
              </dd>
            </div>
            <div className="col-span-2 border-t border-[#C9DFF2] pt-3 sm:col-span-1 sm:border-l sm:border-t-0 sm:pt-0 sm:pl-[1rem]">
              <dt className="text-[0.625rem] font-bold uppercase tracking-[0.12em] text-[#1E63D6]">
                Delegates
              </dt>
              <dd className="mt-[0.25rem] text-[0.75rem] font-medium text-[#0B2E6B]">
                {edition.delegates}
              </dd>
            </div>
          </dl>
        </div>

        <div className="grid grid-cols-2 gap-3 border-t border-[#C9DFF2] pt-[1.5rem] sm:gap-[1.5rem] lg:border-l lg:border-t-0 lg:pl-[2rem] lg:pt-0">
          {edition.leaders.map((leader) => (
            <div
              key={leader.badge}
              className="flex flex-col items-center text-center"
            >
              <div className="relative">
                <img
                  src={leader.image}
                  alt={`${leader.name}, ${leader.role} for ${edition.title}`}
                  className="aspect-[7/9] w-full max-w-[8.75rem] rounded-[0.75rem] border border-[#B3E5FC] object-cover"
                />
                <span className="absolute bottom-[0.5rem] left-[0.5rem] rounded-[0.25rem] bg-[#0B2E6B] px-[0.5rem] py-[0.1875rem] text-[0.625rem] font-bold text-white">
                  {leader.badge}
                </span>
              </div>
              <h3 className="mt-[0.625rem] text-[0.875rem] font-bold leading-[1.2] text-[#0B2E6B]">
                {leader.name}
              </h3>
              <p className="mt-[0.125rem] text-[0.6875rem] leading-[1.2] text-[#1E63D6]">
                {leader.role}
              </p>
              <p className="mt-[0.25rem] text-[0.5625rem] text-[#9BAEC2]">
                {edition.title} ({edition.period})
              </p>
            </div>
          ))}
        </div>
      </article>

      <section
        className="mt-[1.25rem]"
        aria-label={`${edition.title} glimpses`}
      >
        <div className="mb-[1rem] flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-[1rem]">
          <h3 className="flex items-center gap-[0.5rem] text-sm font-bold text-[#0B2E6B] sm:text-[1rem]">
            <span className="h-[0.5rem] w-[0.5rem] rounded-full bg-[#39BDF5]" />
            Glimpses from MUN {editionNumber}.0
          </h3>
          <p className="text-[0.6875rem] text-[#8FA6BC]">
            {edition.glimpsesCaption}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-[1rem] md:grid-cols-4">
          {edition.gallery.map((image, index) => (
            <div
              key={`${edition.title}-image-${index}`}
              className="overflow-hidden rounded-[0.5rem]"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="aspect-[4/3] w-full rounded-[0.5rem] border border-[#B3E5FC] object-cover"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
