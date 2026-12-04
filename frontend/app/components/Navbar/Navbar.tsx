import MUNLogo from "@/app/assets/icons/MUNLogo";
import Link from "next/link";
import NavbarButton from "./NavbarButton";

function Navbar() {
  return (
    <header className="w-full h-10 md:h-20 bg-[#020E2A]/34 flex justify-between items-center px-3 md:px-16 py-2 md:py-4 fixed top-0 left-0 z-50 backdrop-blur-xs">
      <div>
        <Link href="/">
          <MUNLogo className="max-sm:w-8 max-sm:h-7" />
        </Link>
      </div>

      <div className="flex items-center gap-3 md:gap-13">
        <nav className="text-sm text-white font-bold gap-8 w-max hidden md:flex">
          <Link href="/">Home</Link>
          <Link href="/legacy">Legacy</Link>
          <Link href="/organizers">Organizers</Link>
        </nav>

        <NavbarButton />
      </div>
    </header>
  );
}

export default Navbar;