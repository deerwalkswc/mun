import React from "react";

export default function Data() {
  return (
    <div
      className="grid w-95.5 lg:max-xl:w-full lg:max-xl:pl-0 h-[60.5px] top-102 left-9.5
grid-cols-2 items-start justify-between pt-5 pl-3 text-left
border-t border-[#B3E5FC66]
max-md:w-full max-md:h-auto max-md:top-0 max-md:left-0 max-md:pl-0 max-md:gap-3
max-sm:pt-4"
    >
      <div className="flex flex-col items-start justify-between text-left">
        <p
          className="w-45.75 lg:max-xl:w-auto h-4.25
        font-bold text-[#B3E5FC] text-[11px]
        leading-[16.5px] tracking-[0.55px]
        max-md:w-full max-md:h-auto max-sm:text-[9.5px] max-sm:tracking-[0.4px]"
        >
          DELEGATE COHORT
        </p>

        <p
          className="mt-1.5 w-31.5 h-6
            font-bold text-[#FFFFFF] text-[16px]
            leading-6 tracking-normal
            max-md:w-full max-md:h-auto max-sm:mt-1 max-sm:text-[14px]"
        >
          300+ Diplomats
        </p>
      </div>

      <div className="flex flex-col items-end text-right">
        <p
          className="w-45.75 lg:max-xl:w-auto h-4.25
        font-bold text-[#B3E5FC] text-[11px]
        leading-[16.5px] tracking-[0.55px]
        max-md:w-full max-md:h-auto max-sm:text-[9.5px] max-sm:tracking-[0.4px]"
        >
          COMMITTEES
        </p>

        <p
          className="mt-1.5 w-31.5 h-6
            font-bold text-[#FFFFFF] text-[16px]
            leading-6 tracking-normal
            max-md:w-full max-md:h-auto max-sm:mt-1 max-sm:text-[14px]"
        >
          8 Chambers
        </p>
      </div>
    </div>
  );
}
