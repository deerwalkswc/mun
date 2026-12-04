import React from 'react'
export default function Data() {
  return (
<div className='grid w-95.5 h-[60.5px] top-102 left-9.5
grid-cols-2 items-start justify-between pt-5 pl-3 text-left
border-t border-[#B3E5FC66]'>
    <div className='flex flex-col items-start justify-between text-left'>
        <p
        className='w-45.75 h-4.25
        font-bold text-[#B3E5FC] text-[11px]
        leading-[16.5px] tracking-[0.55px]'>
            DELEGATE COHORT
            </p>
            <p
            className='mt-1.5 w-31.5 h-6
            font-bold text-[#FFFFFF] text-16px
            leading-6 tracking-normal'>
                300+ Diplomats
                </p>
    </div>

    <div className='flex flex-col items-end text-right'>
        <p
        className='w-45.75 h-4.25
        font-bold text-[#B3E5FC] text-[11px]
        leading-[16.5px] tracking-[0.55px]'>
            COMMITTEES
            </p>
            
            <p
            className='mt-1.5 w-31.5 h-6
            font-bold text-[#FFFFFF] text-16px
            leading-6 tracking-normal'>
                7 Chambers
                </p>
    </div>

    </div>
)
}


