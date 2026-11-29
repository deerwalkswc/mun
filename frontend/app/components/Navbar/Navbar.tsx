import MUNLogo from "@/app/assets/icons/MUNLogo";
import Link from "next/link";
import React from "react";
import NavbarButton from "./NavbarButton";

function Navbar() {
  return (
    <header className="w-full h-20 bg-[#020E2A]/34 flex justify-between items-center px-16 py-4 fixed">
      <div>
        <MUNLogo />
      </div>
      <div className="flex gap-13 justify-center items-center">
        <nav className="text-base text-white font-bold flex gap-8 w-max">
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
