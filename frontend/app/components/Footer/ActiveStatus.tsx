import React from "react";

function ActiveStatus() {
  return (
    <div
      className="mx-auto flex h-[27px] w-fit sm:mx-0
    items-center justify-center gap-2 
    rounded-[9999px] bg-[#0B2E6B] px-3 text-[10px] 
    font-bold tracking-[0.08em] text-[#4FC3F7] 
    border-[1px] border-[#4FC3F7]/30"
    >
      <span className="h-[8px] w-[8px] rounded-full bg-[#4FC3F7]" />
      <span>4TH EDITION SUMMIT ACTIVE</span>
    </div>
  );
}

export default ActiveStatus;
