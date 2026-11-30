import React from 'react'
import HeroRegisterButton from './HeroRegisterButton'

function TimeDeadline() {
  return (<div className='w-[314px] h-[160.25px] flex flex-col items-center justify-center'>
    <div className='flex gap-[1.5rem] items-center justify-center mb-[1.5rem]'>
    <div className='flex flex-col items-center justify-center '>
        <div className='text-[64px] leading-none font-bold font-[700] text-[#FFD06A]'>78</div>
        <div className='text-[16px] font-normal font-[400] text-[#FFD06A]'>DAYS</div>
    </div>
    <div className='flex flex-col items-center justify-center'>
        <div className='text-[64px] leading-none font-bold font-[700] text-white'>12</div>
        <div className='text-[16px] font-normal font-[400] text-white'>HRS</div>
    </div>
    <div className='flex flex-col items-center justify-center'>
        <div className='text-[64px] leading-none font-bold font-[700] text-[#FFD06A]'>06</div>
        <div className='text-[16px] font-normal font-[400] text-[#FFD06A]'>MIN</div>
    </div>
    <div className='flex flex-col items-center justify-center'>
        <div className='text-[64px] leading-none font-bold font-[700] text-white'>06</div>
        <div className='text-[16px] font-normal font-[400] text-white'>SEC</div>
    </div>
    </div>
    <div><HeroRegisterButton /></div>
  </div>
  )
}

export default TimeDeadline