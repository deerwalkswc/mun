import React from 'react'
import Advantage from './Advantage'
import Info from './Info'

export default function InfoCards() {
  return (
    <main className='w-[1280px] h-[48.5rem] opacity-80
      bg-linear-to-tr from-[#FFFFFF] to-[#8CCAFF]'>
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-6 items-center">
        <div className='grid grid-cols-3 gap-2'>
        <Advantage
          number={1}
          title="Critical Thinking"
          description="Rigorous forensic analysis of international law, historical tresties and multilateral covenants."
        />
        <Advantage
          number={2}
          title="Constructive Dialogue"
          description="Moving beyond partisan gridlock to build persuasive oratory and respectful parliamentary floor debate."
        />
        <Advantage
          number={3}
          title="Consensus Building"
          description="Forging actionable treaty architectures,bilateral back-channel diplomacy, and cohesive cross-bloc alliances."
        />
        </div>
    <div>
    <Info/>
    </div>
    </div>
    </main>
  )
}
