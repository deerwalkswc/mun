import MUNLogo from "@/app/assets/icons/MUNLogo";
import Link from "next/link";
import React from "react";
import NavbarButton from "./NavbarButton";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full h-20 bg-[#020E2A]/34 flex justify-between items-center px-4 py-4 sm:px-8 lg:pl-12 lg:pr-16">
      <div>
        <MUNLogo />
      </div>
      <div className="flex gap-3 justify-center items-center sm:gap-8 lg:gap-13">
        <nav className="text-[0.75rem] sm:text-base text-white font-bold flex gap-2 w-max sm:gap-8">
            <Link href="/">Home </Link>
            <Link href="/legacy">Legacy </Link>
            <Link href="/organizers">Organizers</Link>
        </nav>
        <NavbarButton />
      </div>
    </header>
  );
}

export default Navbar;
