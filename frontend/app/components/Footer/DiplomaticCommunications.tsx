import React from "react";
import InstaIcon from "@/app/assets/icons/insta";
import MailIcon from "@/app/assets/icons/mail";
import LocationIcon from "@/app/assets/icons/location";
import PhoneIcon from "@/app/assets/icons/phone";

function DiplomaticCommunications() {
  return (
    <section className="w-full">
      <h2
        className="text-[12px] font-bold tracking-[0.12rem]  
      border-b-[1px] pb-[8px] 
      border-[#4FC3F7]/20 text-[#4FC3F7]"
      >
        DIPLOMATIC COMMUNICATIONS
      </h2>
      <address className="mt-4 flex flex-col gap-3 not-italic text-[13px] leading-5 text-[#D7EAFE] break-words">
        <a
          className="transition-colors hover:text-white"
          href="https://instagram.com/deerwalkmun4.0"
          target="_blank"
          rel="noreferrer"
        >
          <InstaIcon className="mr-2 inline-block" />
          @deerwalkmun4.0
        </a>
        <a
          className="transition-colors hover:text-white"
          href="mailto:deerwalkmun@deerwalk.edu.np"
        >
          <MailIcon className="mr-2 inline-block" />
          deerwalkmun@deerwalk.edu.np
        </a>
        <a
          className="transition-colors hover:text-white"
          href="tel:+9779847259765"
        >
          <PhoneIcon className="mr-2 inline-block" />
          +977 9842759765 / 9761887136
        </a>
        <p>
          <LocationIcon className="mr-2 inline-block" />
          Deerwalk Institute of Technology, Sifal, Kathmandu, Nepal
        </p>
      </address>
    </section>
  );
}

export default DiplomaticCommunications;
