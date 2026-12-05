
const statistics = [
  {
    label: "EDITIONS",
    value: "3+",
  },
  {
    label: "DELEGATES",
    value: "Add number",
  },
  {
    label: "COMMITTEES",
    value: "Add number",
  },
  {
    label: "COUNTRIES",
    value: "Add number",
  },
];

export default function Statistics() {
  return (
    <section className="bg-[#F8FCFF] px-6 py-16 md:px-12">
      <div className="mx-auto max-w-7xl">

        <p className="mb-3 text-sm font-bold tracking-widest text-[#1E63D6]">
          OUR IMPACT
        </p>

        <h2 className="mb-10 text-3xl font-bold text-[#0B2E6B]">
          Making a Difference
        </h2>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">

          {statistics.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#B3E5FC] bg-white p-6"
            >
              <h3 className="mb-3 text-3xl font-bold text-[#1E63D6]">
                {item.value}
              </h3>

              <p className="text-xs font-bold tracking-wider text-[#0B2E6B]">
                {item.label}
              </p>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
