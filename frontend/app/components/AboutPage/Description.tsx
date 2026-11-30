import React from 'react'

export default function Description() {
  return (
    <div 
    className='flex w-full max-w-[720px]
     flex-col items-start text-left'>
      <div
      className='mb-5 flex items-center gap-3'>
      <span className="inline-block h-[2px] w-[36px]
       shrink-0 bg-[#0B3574]" />
      <span className=' w-[138px] h-[18px] whitespace-nowrap
      font-bold text-700 text-[12px] text-[#042E73]
      leading-[18px] tracking-[2.4px] items-center uppercase'>
      ABOUT DEERMUN
      </span>
    </div>

    <h2
    className='w-[586px] h-[80px]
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
