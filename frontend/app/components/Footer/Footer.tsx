import React from 'react'
import ActiveStatus from './ActiveStatus'
import LogoName from './LogoName'
import DiplomaticCommunications from './DiplomaticCommunications'
import SecLeadership from './SecLeadership'
import CopyRight from './CopyRight'
import Quote from './Quote'


function Footer() { 
  return (
    <footer className="w-full cursor-default bg-[#011D5A]/84 border-t-[2px] border-[#011D5A]/90 px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center text-white">
            <div className="grid w-full gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-start md:gap-10 lg:gap-[72px]">
              <div className="flex min-w-0 flex-col">
                <LogoName />
                <div className="mt-5">
                  <Quote />
                </div>
                <div className="mt-5">
                  <SecLeadership />
                </div>
              </div>
              <div className="w-full md:min-w-[280px] md:pt-1 lg:min-w-[340px]">
                <DiplomaticCommunications />
              </div>
              </div>
              <div className="mt-8 flex w-full flex-col gap-5 border-t border-[#4FC3F726] pt-6 text-center md:flex-row md:items-center md:justify-between md:text-left md:mt-10 md:pt-8">
                <CopyRight />
                <div className="flex w-full justify-center px-2 py-1 md:w-auto md:shrink-0 md:justify-end md:px-0 md:py-0">
                  <ActiveStatus />
                </div>
              </div>
        </div>
    </footer>
  )
}

export default Footer