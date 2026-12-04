import Calender from "@/app/assets/icons/Calender";
import React from "react";

function DateAddress() {
  return (
    <div
      className="flex flex-col md:flex-row w-[calc(100%-60px)] min-w-0 max-w-[450px] mx-auto md:w-[42rem] md:min-w-[300px] md:max-w-none md:mx-[11.75rem] h-[90px] md:h-[3rem]
      bg-[#1E63D6] rounded-[16px] md:rounded-[32px] md:w-[672px]
      my-[1.563rem] gap-[15px] md:gap-[14px] items-center justify-center text-white text-[10px] md:text-[14px]
      leading-[12px] font-[500] md:font-[700] text-center
      
      "
    >
      <span className="flex items-center gap-[6px] md:gap-[10px]">
        <Calender />
        <p className="text-white text-[16px] md:text-[14px] leading-[12px] md:leading-[20px] font-[500] md:font-[700]">
          January 22–24, 2027
        </p>
      </span>
      <p className="hidden md:block">|</p>
      <p className="text-white text-[13px] md:text-[14px] leading-[12px] md:leading-[20px] font-[500] md:font-[700] px-[10px] md:px-[0px] text-center">
        <svg
          xmlns="http://w3.org"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="#ffffff"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          className="mr-2 w-[13px] h-[13px] inline-block md:hidden mb-[2px]"
        >
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        Deerwalk Institute of Technology, <br className="hidden" />
        Sifal, Kathmandu, Nepal
      </p>
    </div>
  );
}

export default DateAddress;
