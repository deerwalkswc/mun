import UserCheck from "@/app/assets/icons/UserCheck";
import React from "react";
import Link from "next/link";

function HeroRegisterButton() {
  return (
    <Link
      href="/register"
      className="cursor-pointer w-[180.5px] md:w-[198.5px] h-[45.25px] md:h-[49.25px]
        bg-gradient-to-t from-[#011D5A] to-[#023D95]
        text-white font-[800] rounded-full
        flex items-center justify-center gap-[8px]
        border-[#B3E5FC] border-[0.5px] text-[14px] md:text-[16px] hover:scale-[1.02] transition-transform duration-200 "
    >
      <UserCheck />
      REGISTER NOW
    </Link>
  );
}

export default HeroRegisterButton;
