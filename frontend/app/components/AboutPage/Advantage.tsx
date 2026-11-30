import React from 'react'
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
     hover:shadow-[11px_9px_10px_0px_#254B86]
     hover:shadow-[#254B86]
     hover:border-[#FFFFFF]
     transition-all duration-300">

     <span
    className='font-bold text-[#0B2E6B] text-xl 
     align-middle w-3.25 h-7.5 
     leading-snug tracking-normal items-start
     transition-colors duration-300
     group-hover:text-white'>
        {number}.
     </span>

     <h3
     className='font-bold text-[#011D5A] text-15px
     align-middle w-[206.67] h-20.5
     whitespace-nowrap 
     leading-[22.5px] tracking-normal items-center
     group-hover:text-[#B3E5FC]'>
        {title}
     </h3>

     <p
     className='text-400 text-[#011D5A] text-[12.5px]
     align-middle w-[160.68px] h-20.5
     leading-[20.31px] tracking-normal items-center
     group-hover:text-[#FFFFFF]'> 
        {description}
     </p>
    </div>
  );
}
