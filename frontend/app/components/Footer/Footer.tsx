import React from 'react'
import ActiveStatus from './ActiveStatus'
import LogoName from './LogoName'
import DiplomaticCommunications from './DiplomaticCommunications'
import SecLeadership from './SecLeadership'
import CopyRight from './CopyRight'
import Quote from './Quote'


function Footer() { 
  return (
    <footer className="w-full h-[415.5px] p-[48px] bg-[#011D5A]/84 border-t-[2px] border-[#011D5A]/90"> 
      <div className="mx-auto mt-auto w-full max-w-[1200px]
      text-white mb-63 h-[322.5px] 
      flex flex-col justify-center items-center p-[40px]"> 
            <div className="flex h-[256.2px] gap-[24px] w-fit">
              <div className="flex flex-col">
                <LogoName />
                <div className="mt-5">
                  <Quote />
                </div>
                <div className="mt-5">
                  <SecLeadership />
                </div>
              </div>
              <div className="lg:pl-[72px]">
                <DiplomaticCommunications />
              </div>
              </div>
              <div className="mx-auto flex border-t border-[#4FC3F726]
              justify-between items-center pt-[32px] mt-1 w-full max-w-[1024px]">
                <CopyRight />
                <ActiveStatus />
              </div>
        </div>
    </footer>
  )
}

export default Footer