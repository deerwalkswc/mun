
type GalleryItemProps = {
  title: string;
  image: string;
  description: string;
};

function GalleryItem({ title, image, description }: GalleryItemProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#B3E5FC] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden bg-[#EAF6FF]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-5">
        <h3 className="mb-2 text-xl font-bold text-[#0B2E6B]">
          {title}
        </h3>
        <p className="text-sm leading-6 text-slate-600">
          {description}
        </p>
      </div>
    </article>
  );
}

export default function Gallery() {
  return (
    <section className="bg-[#F8FCFF] px-6 py-16 md:px-12 md:py-20">
      <div className="mx-auto max-w-7xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#1E63D6]">
          MOMENTS THAT DEFINE US
        </p>

        <h2 className="mb-4 text-3xl font-bold text-[#0B2E6B] md:text-4xl">
          Our Memories
        </h2>

        <p className="mb-10 max-w-2xl leading-7 text-slate-600">
          A collection of moments, experiences, and memories
          from our DeerMUN journey.
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <GalleryItem
            title="DeerMUN 1.0"
            image="/legacy/images/edition-1.jpg"
            description="Highlights from our inaugural summit."
          />

          <GalleryItem
            title="DeerMUN 2.0"
            image="/legacy/images/edition-2.jpg"
            description="Memorable moments from our second edition."
          />

          <GalleryItem
            title="DeerMUN 3.0"
            image="/legacy/images/edition-3.jpg"
            description="Another chapter in our MUN journey."
          />
        </div>
      </div>
    </section>
  );
}
