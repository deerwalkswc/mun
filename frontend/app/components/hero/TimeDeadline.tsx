"use client";

import React, { useState, useEffect } from "react";
import HeroRegisterButton from "./HeroRegisterButton";

// Set your target date directly here (YYYY-MM-DDTHH:MM:SS)
const TARGET_DATE = "2027-01-22T00:00:00";

const UNITS = [
  { key: "days", label: "DAYS", colorClass: "text-[#FFD06A]" },
  { key: "hours", label: "HRS", colorClass: "text-white" },
  { key: "minutes", label: "MIN", colorClass: "text-[#FFD06A]" },
  { key: "seconds", label: "SEC", colorClass: "text-white" },
] as const;

function TimeDeadline() {
  const [hasMounted, setHasMounted] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    setHasMounted(true);

    const calculateTimeLeft = () => {
      const difference = new Date(TARGET_DATE).getTime() - new Date().getTime();

      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const format = (num: number) =>
    hasMounted ? String(num).padStart(2, "0") : "00";

  return (
    <div className="w-fit h-[50px] min-h-[160.25px] flex flex-col items-center justify-center">
      <div className="flex gap-[0.75rem] md:gap-[1.5rem] items-baseline justify-center mb-[1.5rem]">
        {UNITS.map(({ key, label, colorClass }) => (
          <div
            key={key}
            className="w-[4rem] shrink-0 flex flex-col items-center justify-center"
          >
            <div
              style={{ fontVariantNumeric: "tabular-nums" }}
              className={`text-[45px] md:text-[64px]leading-none font-bold font-[700] tabular-nums ${colorClass}`}
            >
              {format(timeLeft[key])}
            </div>
            <div
              className={`text-[12px] md:text-[16px] font-normal font-[400] md:mt-1 ${colorClass}`}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
      <div>
        <HeroRegisterButton />
      </div>
    </div>
  );
}

export default TimeDeadline;
