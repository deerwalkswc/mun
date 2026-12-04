import React from 'react'
import Data from './Data'
import MUNLogo from '@/app/assets/icons/MUNLogo'

export default function Info() {
  return (
    // <div
    //   className='flex h-131 w-md
    //   flex-col items-center justify-between text-center
    //   rounded-2xl bg-linear-to-b from-[#234985] to-[#023A90]
    //   border border-[#B3E5FC] px-10 pt-10.75 pb-14'
    // >
    <div className='flex flex-col h-131 w-md items-center justify-between text-center rounded-2xl bg-linear-to-b from-[#234985] to-[#023A90] border border-[#B3E5FC] px-10 pt-10.75 pb-14'>
      <div className='flex flex-col items-center'>
        <MUNLogo width={196} height={166} className='shrink-0 mb-8' />

        <h3
          className='font-bold text-[#B3E5FC] text-[20px]
          w-81 h-7 leading-7 tracking-normal text-center'
        >
          Deerwalk Institute of Technology
        </h3>

        <p
          className='mt-3 w-89
          font-normal text-[13px] text-white/90
          leading-[19.5px] tracking-normal text-center'
        >
          Kathmandu&apos;s premier academic center for computer science
          and technological leadership, fostering future diplomats and
          global thought leaders.
        </p>
      </div>
      <Data/>
    </div>
  )
}
