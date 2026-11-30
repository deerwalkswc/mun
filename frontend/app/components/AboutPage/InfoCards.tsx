import React from 'react'
import Advantage from './Advantage'
import Info from './Info'
import Description from './Description'

export default function InfoCards() {
  return (
    <main
      className="flex min-h-194 w-full items-center justify-center px-10 py-16
      bg-linear-to-tr from-[#FFFFFF] to-[#8CCAFF]/80"
    >
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-end gap-10 lg:grid-cols-[1.5fr_1fr]">
      <div className="flex flex-col items-start justify-between gap-6">
        <div className='lg:translate-x-6 lg:-translate-y-18 '>
        <Description/>
        </div>
        <div className="mt-auto grid w-full grid-cols-3 items-start gap-5">
          <Advantage
            number={1}
            title="Critical Thinking"
            description="Rigorous forensic analysis of international law, historical treaties and multilateral covenants."
          />
          <Advantage
            number={2}
            title="Constructive Dialogue"
            description="Moving beyond partisan gridlock to build persuasive oratory and respectful parliamentary floor debate."
          />
          <Advantage
            number={3}
            title="Consensus Building"
            description="Forging actionable treaty architectures, bilateral back-channel diplomacy, and cohesive cross-bloc alliances."
          />
        </div>
        </div>

        <div className=" flex justify-center lg:translate-y-6 lg:-translate-x-4 lg:justify-end">
          <Info />
        </div>
      </div>
    </main>
  )
}
