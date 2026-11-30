import React from 'react'
import ActiveStatus from './ActiveStatus'
import LogoName from './LogoName'
import DiplomaticCommunications from './DiplomaticCommunications'
import SecLeadership from './SecLeadership'
import CopyRight from './CopyRight'
import Quote from './Quote'


function Footer() { 
  return (
    <footer className="mt-auto w-full border-t-2 border-[#011D5AE6]/90 bg-gradient-to-b from-[#042E73]/84 to-[#011D5A] text-white lg:h-[434.5px]">
      <div className="mx-auto grid h-full max-w-[1280px] gap-8 px-6 pt-12 pb-8 md:px-12 lg:grid-cols-[512px_1fr] lg:px-20 lg:pt-[52px] ">
        <div className="grid content-start">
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
      <div className="-mt-[80px] border-t border-[#4FC3F726] justify-center items-center">
        <div className="mx-auto my-[10px] flex h-[54px] max-w-[1280px] flex-col justify-center gap-2 px-6 md:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-20">
          <CopyRight />
          <ActiveStatus />
        </div>
      </div>
    </footer>
  )
}

export default Footer