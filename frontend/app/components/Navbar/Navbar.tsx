"use client";

import MUNLogo from "@/app/assets/icons/MUNLogo";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import NavbarButton from "./NavbarButton";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const handlePointerDown = (event: MouseEvent | TouchEvent) => {
            const target = event.target as Node;
            if (
                menuRef.current &&
                !menuRef.current.contains(target) &&
                buttonRef.current &&
                !buttonRef.current.contains(target)
            ) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handlePointerDown);
            document.addEventListener("touchstart", handlePointerDown, {
                passive: true,
            });
        }

        return () => {
            document.removeEventListener("mousedown", handlePointerDown);
            document.removeEventListener("touchstart", handlePointerDown);
        };
    }, [isOpen]);

    return (
        <>
            <nav className="fixed top-0 left-0 z-40 flex w-full max-w-[100vw] items-center justify-between bg-[#020E2A]/34 px-3 py-2 backdrop-blur-xs max-md:h-15 md:h-20 md:px-16 md:py-4">
                <div>
                    <Link href="/">
                        <MUNLogo className="max-sm:w-12.5 max-sm:h-10" />
                    </Link>
                </div>

                <div className="flex items-center gap-3 md:gap-12">
                    <nav className="text-[14px] md:text-[18px] text-white font-bold gap-12 w-max hidden md:flex">
                        <Link href="/">Home</Link>
                        {/* <Link href="/legacy">Legacy</Link> */}
                        <Link href="/organizers">Organizers</Link>
                    </nav>

                    <div className="hidden md:block">
                        <NavbarButton />
                    </div>

                    {/* Mobile Hamburger Button */}
                    <button
                        ref={buttonRef}
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        className="md:hidden relative z-50 text-white p-1 focus:outline-none w-10 h-10 flex items-center justify-center rounded-full bg-[#1E63D666] border border-[#B3E5FC4D] touch-manipulation"
                    >
                        <svg
                            className="w-6 h-6 pointer-events-none"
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
            </nav>

            {/* Backdrop Overlay */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                />
            )}

            {/* Slide-out Side Menu */}
            <aside
                ref={menuRef}
                aria-hidden={!isOpen}
                className={`fixed top-0 right-0 h-dvh w-44 bg-[#020E2A] text-white z-50 p-6 flex flex-col shadow-2xl md:hidden transition-transform duration-300 ease-in-out ${isOpen
                    ? "translate-x-0 pointer-events-auto"
                    : "translate-x-full pointer-events-none"
                    }`}
            >
                <div className="flex justify-end mb-8">
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close menu"
                        className="text-white p-1 hover:text-gray-300 focus:outline-none touch-manipulation"
                    >
                        <svg
                            className="w-6 h-6 pointer-events-none"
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

                <nav className="flex flex-col gap-6 text-base font-bold">
                    <Link
                        href="/"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setIsOpen(false)}
                        className="hover:text-gray-300 transition-colors"
                    >
                        Home
                    </Link>
                    {/* <Link
            href="/legacy"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
            className="hover:text-gray-300 transition-colors"
          >
            Legacy
          </Link>
          */}
                    <Link
                        href="/organizers"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => setIsOpen(false)}
                        className="hover:text-gray-300 transition-colors"
                    >
                        Organizers
                    </Link>
                    <div
                        onClick={() => setIsOpen(false)}
                        className="font-normal border-t border-[#B3E5FC]/50 mt-6 pt-6"
                    >
                        <NavbarButton />
                    </div>
                </nav>
            </aside>
        </>
    );
}

export default Navbar;
