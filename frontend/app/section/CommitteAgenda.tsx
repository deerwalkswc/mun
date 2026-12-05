import Image from "next/image";
import MainCard from "../components/CommitteeAgenda/MainCard";
import releaseIcon from "../assets/icons/verified.svg";
import { withBasePath } from "../utils/withBasePath";

const BG_IMAGE = withBasePath("/images/committee-bg.svg");

export default function CommitteAgenda() {
  return (
    <section
      id="committees"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#4fc3f7]/40 px-6 py-16 md:px-16"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={BG_IMAGE}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top"
      />

      <div className="relative mx-auto w-full max-w-10xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-10 bg-[#0b2e6b]" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#0b2e6b]">
                Deliberative Chambers
              </p>
            </div>
            <h2 className="mt-3 text-4xl font-bold text-[#0b2e6b] md:text-5xl">
              Committees &amp; Agendas
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-[#0b2e6b] px-4 py-2 text-xs font-medium text-white">
            <Image
              src={releaseIcon}
              alt=""
              width={16}
              height={16}
              unoptimized
              className="h-4 w-4"
            />
            Background Guides Release: Dec 15, 2026
          </span>
        </div>

        <MainCard />
      </div>
    </section>
  );
}
