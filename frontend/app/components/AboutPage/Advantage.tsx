import React from "react";

interface AdvantageProps {
  number: number;
  title: string;
  description: string;
}

export default function Advantage({
  number,
  title,
  description,
}: AdvantageProps) {
  return (
    <div
      className="group flex flex-col justify-start w-53.75 h-[209.81px]
     relative top-5 left-5 rounded-2xl
     border-[3px] border-[#0B2E6B]
     pt-5 pr-5 pb-[2.519rem] pl-5 gap-[3.5px]
     bg-[#FFFFFF99]
     shadow-[1px_2px_10px_0px_#00000066]
     hover:bg-[#042E73D6]
     hover:cursor-none
     hover:shadow-[11px_9px_10px_0px_#254B86]
     hover:border-[#FFFFFF]
     transition-all duration-300
     max-md:top-0 max-md:left-0
     max-md:w-full max-md:max-w-none
     max-md:h-auto max-md:min-h-0
     max-md:p-3.5 max-md:gap-1
     max-sm:rounded-xl
     lg:max-xl:w-48 lg:max-xl:h-auto lg:max-xl:min-h-[209.81px]
     lg:max-xl:p-3.5 lg:max-xl:pb-8"
    >
      <span
        className="font-bold text-[#0B2E6B] text-xl
     align-middle w-3.25 h-7.5
     leading-snug tracking-normal items-start
     transition-colors duration-300
     group-hover:text-white
     max-sm:text-base max-sm:w-auto max-sm:h-auto"
      >
        {number}.
      </span>

      <h3
        className="font-bold text-[#011D5A] text-[15px]
     align-middle w-[206.67px] h-20.5
     whitespace-nowrap
     leading-[22.5px] tracking-normal items-center
     group-hover:text-[#B3E5FC]
     max-md:w-full max-md:h-auto! max-md:whitespace-normal
     max-sm:text-[13px] max-sm:leading-4.25
     lg:max-xl:w-full lg:max-xl:h-auto lg:max-xl:whitespace-normal lg:max-xl:text-[13px]"
      >
        {title}
      </h3>

      <p
        className="text-[#011D5A] text-[12.5px]
     align-middle w-[160.68px] h-20.5
     leading-[20.31px] tracking-normal items-center
     group-hover:text-[#FFFFFF]
     max-md:w-full max-md:h-auto!
     max-sm:text-[11px] max-sm:leading-4
     lg:max-xl:w-full lg:max-xl:h-auto lg:max-xl:text-[12px]"
      >
        {description}
      </p>
    </div>
  );
}
