import React from "react";

function UserCheck({ className = "" }) {
  return (
    <div>
      <svg
        xmlns="http://w3.org"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-label="Verified user"
        className={`w-[15px] h-[13px] md:w-5 md:h-[18px] text-white ${className}`}
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <polyline points="16 11 18 13 22 9" />
      </svg>
    </div>
  );
}

export default UserCheck;
