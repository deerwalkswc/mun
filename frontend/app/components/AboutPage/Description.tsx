import React from 'react'

export default function Description() {
  return (
    <div 
    className='flex w-full max-w-180
     flex-col items-start text-left'>
      <div
      className='mb-5 flex items-center gap-3'>
      <span className="inline-block h-0.5 w-9
       shrink-0 bg-linear-to-b from-[rgba(35,73,133,0.84)] to-[rgba(2,58,144,0.84)]   " />
      <span className=' w-34.5 h-4.5 whitespace-nowrap
      font-bold text-700 text-[12px] text-[#042E73]
      leading-4.5 tracking-[2.4px] items-center uppercase'>
      ABOUT DEERMUN
      </span>
    </div>

    <h2
    className='w-146.5 h-20
    font-bold text-[36px] text-[#042E73] text-700
    leading-10 tracking-normal text-justify items-center mb-5'>
      An Academic Forum for Forensic
      Diplomacy and Global Consensus
    </h2>
    <p
    className='w-[591px] h-[104px]
    font-normal text-[16px] text-[#1F3A5F]
    leading-[26px] tracking-[-1px] text-justify items-center'>
      Hosted at the Deerwalk Institute of Technology, Deerwalk Model United Nationsis an authentic
      parliamentary simulation convening young delegates to deliberate on complex multilateral
      impasses.We transcend conventional rhetoric through disciplined research, structured
       procedural debate, and nuanced bilateral negotiations.
    </p>
    </div>
  )
}
