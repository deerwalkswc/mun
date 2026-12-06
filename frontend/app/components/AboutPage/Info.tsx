import React from "react";
import Data from "./Data";
import MUNLogo from "@/app/assets/icons/MUNLogo";

export default function Info() {
  return (
    <div
      className="flex flex-col h-131 w-full max-w-md min-w-0
    items-center justify-between text-center
     rounded-2xl bg-linear-to-b from-[#234985] to-[#023A90] border border-[#B3E5FC]
      px-10 pt-10.75 pb-14
      max-md:h-auto max-md:px-6 max-md:pt-8 max-md:pb-8 gap-8
      lg:max-xl:w-80 lg:max-xl:max-w-none lg:max-xl:px-6"
    >
      <div className="flex flex-col items-center w-full min-w-0">
        <MUNLogo
          width={196}
          height={166}
          className="shrink-0
         mb-5 sm:mb-8 w-[clamp(120px,35vw,196px)] h-auto"
        />

        <h3
          className="font-bold text-[#B3E5FC]
          text-[clamp(16px,4vw,20px)]
          w-full h-auto leading-7 tracking-normal text-center"
        >
          Deerwalk Institute of Technology
        </h3>

        <p
          className="mt-3 w-89 lg:max-xl:w-full
          font-normal text-[13px] text-white/90
          leading-[19.5px] tracking-normal text-center
          max-md:w-full max-md:max-w-89 max-md:h-auto
          max-sm:mt-2 max-sm:text-[12px] max-sm:leading-4.5"
        >
          Kathmandu&apos;s premier academic center for computer science and
          technological leadership, fostering future diplomats and global
          thought leaders.
        </p>
      </div>

      <Data />
    </div>
  );
}
