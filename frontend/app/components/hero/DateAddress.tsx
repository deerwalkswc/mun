import Calender from "@/app/assets/icons/Calender";
import React from "react";

function DateAddress() {
  return (
    <div
      className="w-[19rem] md:w-[42rem] h-[2rem] md:h-[3rem]
    bg-[#1E63D6] rounded-[32px] mx-[11.75rem] 
    my-[1.563rem] flex  
    md:gap-[14px] items-center justify-center  text-white text-[10px] md:text-[14px]
    leading-[12px] font-[500] md:font-[700] gap-2 text-center"
    >
      <span>
        <Calender />
      </span>
      <p>January 22–24, 2027</p>
      <p>|</p>
      <p>
        Deerwalk Institute of Technology, <br className="md:hidden" />
        Sifal, Kathmandu, Nepal
      </p>
    </div>
  );
}

export default DateAddress;
