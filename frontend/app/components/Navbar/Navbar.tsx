"use client";

import MUNLogo from "@/app/assets/icons/MUNLogo";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import NavbarButton from "./NavbarButton";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <header className="w-screen max-md:h-15 md:h-20 bg-[#020E2A]/34 flex justify-between items-center px-3 md:px-16 py-2 md:py-4 fixed top-0 left-0 z-50 backdrop-blur-xs">
      <div>
        <Link href="/">
          <MUNLogo className="max-sm:w-12.5 max-sm:h-10" />
        </Link>
      </div>

      {/* Right side: Desktop Nav + NavbarButton + Mobile Hamburger */}
      <div className="flex items-center gap-3 md:gap-13">
        <nav className="text-sm text-white font-bold gap-8 w-max hidden md:flex">
          <Link href="/">Home</Link>
          <Link href="/legacy">Legacy</Link>
          <Link href="/organizers">Organizers</Link>
        </nav>

        <NavbarButton />

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open menu"
          aria-expanded={isOpen}
          className="md:hidden text-white p-1 focus:outline-none w-10 h-10 flex items-center justify-center rounded-full bg-[#1E63D666] border-[1px] border-[#B3E5FC4D]"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity"
        />
      )}

      {/* Slide-out Side Menu */}
      <aside
        ref={menuRef}
        aria-hidden={!isOpen}
        inert={!isOpen}
        style={{
          transition: isOpen
            ? "translate 300ms ease-in-out, visibility 0s"
            : "translate 300ms ease-in-out, visibility 0s linear 300ms",
        }}
        className={`fixed top-0 right-0 h-dvh w-40 bg-[#020E2A]/95 text-white z-50 p-6 flex flex-col shadow-2xl md:hidden ${
          isOpen
            ? "translate-x-0 visible pointer-events-auto"
            : "translate-x-full invisible pointer-events-none"
        }`}
      >
        {/* Close Button */}
        <div className="flex justify-end mb-8">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="text-white p-1 hover:text-gray-300 focus:outline-none"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Links */}
        <nav className="flex flex-col gap-6 text-base font-bold">
          <Link
            href="/"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition-colors"
          >
            Home
          </Link>
          <Link
            href="/legacy"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition-colors"
          >
            Legacy
          </Link>
          <Link
            href="/organizers"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition-colors"
          >
            Organizers
          </Link>
        </nav>
      </aside>
    </header>
  );
}

export default Navbar;
