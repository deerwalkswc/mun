import React from "react";
import Link from "next/link";

function NavbarButton() {
  return (
    <Link href="/register">
      <button
        className="w-[119px] h-[34px] md:w-[9.151rem] md:h-[2.469rem] px-3 py-2 md:px-5 gap-2 flex rounded-full bg-linear-to-b from-[#023D95] to-[#011D5A] border-[0.3px] shadow-[0px_1px_2px_0px_#1E63D633]
 border-[#B3E5FC]/50 justify-center items-center cursor-pointer"
      >
        <p className="text-white font-bold text-[11px] md:text-[13px]">
          REGISTER NOW
        </p>
      </button>
    </Link>
  );
}

export default NavbarButton;
