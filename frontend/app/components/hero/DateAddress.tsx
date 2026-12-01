import Calender from '@/app/assets/icons/Calender'
import React from 'react'

function DateAddress() {
  return (
    <div className='w-[42rem] h-[3rem] 
    bg-[#1E63D6] rounded-[32px] mx-[11.75rem] 
    my-[1.563rem] flex  top-[14px] right-[16px] bottom-[14px] left-[16px] 
    gap-[14px] items-center justify-center font-bold text-white text-[14px] 
    leading-[20px] font-[700] gap-[8px]'>
      <p><Calender /></p>
      <p>January 22–24, 2027</p>
      <p>|</p>
      <p>Deerwalk Institute of Technology, Sifal, Kathmandu, Nepal</p>
    </div>
  )
}

export default DateAddress