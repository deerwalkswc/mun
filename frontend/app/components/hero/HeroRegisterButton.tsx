import UserCheck from "@/app/assets/icons/UserCheck";
import React from "react";

function HeroRegisterButton() {
  return (
    <div
      className="w-[150.5px] md:w-[198.5px] h-[35.25px] md:h-[49.25px] 
    bg-gradient-to-t from-[#011D5A] to-[#023D95] 
    text-white font-bold rounded-full 
    flex items-center justify-center gap-[8px] 
    border-[#B3E5FC] border-[0.5] text-[10px] md:text-[16px]"
    >
      <UserCheck />
      REGISTER NOW
    </div>
  );
}

export default HeroRegisterButton;
