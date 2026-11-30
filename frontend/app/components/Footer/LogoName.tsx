import MUNLogo from '@/app/assets/icons/MUNLogo'
import React from 'react'

function LogoName() {
  return (
    <div className="flex items-center gap-3">
      <MUNLogo width={58} height={52} className="shrink-0" />
      <div>
        <p className="text-[1.125rem] font-bold leading-[1.1] text-white">
          DEERWALK MUN
        </p>
        <p className="mt-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-[#B3E5FC]">
          4TH EDITION
        </p>
      </div>
    </div>
  )
}

export default LogoName