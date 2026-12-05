import React from 'react'
import Info from './Info'
import Description from './Description'
import Advantage from './Advantage'

function About2() {
  return (
    <div className='flex gap-10 min-h-194 w-full min-w-0 items-center justify-center py-16
      lg:max-xl:gap-9 lg:max-xl:px-3
      lg:flex-wrap lg:content-center lg:items-stretch
      bg-linear-to-tr from-white/84 to-[#8CCAFF]/84
      max-lg:flex-col max-lg:px-4 max-lg:py-10 max-lg:gap-8
      max-sm:px-4 max-sm:py-8 max-sm:gap-6 max-sm:overflow-x-clip'>

        <div className='lg:flex max-lg:w-full max-lg:contents'>

        <div className='flex flex-col gap-10 lg:justify-between lg:pb-5 max-lg:contents'>

            <div className='ml-10 mt-0 lg:max-xl:ml-0 max-lg:ml-0 max-lg:order-1 max-lg:w-full'>
                <Description/>
            </div>

            <div className='flex gap-7.5 lg:max-xl:gap-5 items-start
             max-lg:order-3 max-md:w-full
             max-md:grid max-md:grid-cols-1
             max-md:gap-3.5 max-md:place-items-stretch'>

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

                <div className='max-md:w-full'>

                <Advantage
                            number={3}
                            title="Consensus Building"
                            description="Forging actionable treaty architectures, bilateral back-channel diplomacy, and cohesive cross-block alliances."
                />

                </div>

            </div>

        </div>
        </div>

        <div className='max-lg:order-2 max-lg:w-full max-lg:flex max-lg:justify-center'>
            <Info />
        </div>

    </div>
  )
}

export default About2