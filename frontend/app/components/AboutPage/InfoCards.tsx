import React from 'react'
import Info from './Info'
import Description from './Description'
import Advantage from './Advantage'

function About2() {
  return (
    <div className='flex gap-10 min-h-194 w-full items-center justify-center  py-16
      bg-linear-to-tr from-white/84 to-[#8CCAFF]/84'>
        <div>
        <div className='flex flex-col gap-10 '>
            <div className='ml-10 mt-0'>
                <Description/>
            </div>
            <div className='flex gap-7.5 items-start '>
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
        </div>
        <div>
            <Info />
        </div>
    </div>
  )
}

export default About2