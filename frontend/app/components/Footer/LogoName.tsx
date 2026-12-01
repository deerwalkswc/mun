import MUNLogo from '@/app/assets/icons/MUNLogo'
import React from 'react'

function LogoName() {
  return (
    <div className="flex items-center gap-3">
      <MUNLogo className="h-[91.2px] w-[100.46px] shrink-0" />
      <div>
        <p className="text-[24px] font-bold leading-[1.1] text-white">
          DEERWALK MUN
        </p>
        <p className="mt-1 text-[11px] font-semibold 
        uppercase tracking-[0.14rem] text-[#B3E5FC]">
          4TH EDITION
        </p>
      </div>
    </div>
  )
}

export default LogoName