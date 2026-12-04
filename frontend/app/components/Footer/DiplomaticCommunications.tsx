import React from 'react'

function DiplomaticCommunications() {
  return (
    <section>
      <h2 className="text-[12px] font-bold tracking-[0.12em] text-[#4FC3F7]">
        DIPLOMATIC COMMUNICATIONS
      </h2>
      <address className="mt-4 flex flex-col gap-3 not-italic text-[13px] text-[#D7EAFE]">
        <a className="transition-colors hover:text-white" href="https://instagram.com/deerwalkmun" target="_blank" rel="noreferrer">
          @deerwalkmun
        </a>
        <a className="transition-colors hover:text-white" href="mailto:deerwalkmun@deerwalk.edu.np">
          deerwalkmun@deerwalk.edu.np
        </a>
        <a className="transition-colors hover:text-white" href="tel:+9779847259765">
          +977 9847259765 / 979100011
        </a>
        <p>Deerwalk Institute of Technology, Sifal, Kathmandu, Nepal</p>
      </address>
    </section>
  )
}

export default DiplomaticCommunications