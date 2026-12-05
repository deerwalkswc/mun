import MUNLogo from "@/app/assets/icons/MUNLogo";
import React from "react";

function LogoName() {
  return (
    <div className="flex items-center gap-3">
      <MUNLogo className="h-[72px] w-[80px] shrink-0 sm:h-[91.2px] sm:w-[100.46px]" />
      <div className="min-w-0">
        <p className="text-[20px] font-bold leading-[1.1] text-white sm:text-[24px]">
          DEERWALK MUN
        </p>
        <p className="mt-1 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14rem] text-[#B3E5FC]">
          <span>4.0</span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F4C456]"
          />
          <span>4TH EDITION</span>
        </p>
      </div>
    </div>
  );
}

export default LogoName;
