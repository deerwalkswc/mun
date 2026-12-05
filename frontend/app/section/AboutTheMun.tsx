import React from 'react'
import Image from 'next/image'
import About2 from '../components/AboutPage/About2'

function AboutTheMun() {
  return (
  
      <div
      className="justify-center items-center flex font-generalsans 
     flex-col bg-[url('/images/about.svg')] bg-no-repeat bg-cover bg-top
     bg-[#8CCAFF] [background-image:linear-gradient(to_bottom,transparent_calc(100vw/1.6_-_96px),#8CCAFF_calc(100vw/1.6)) ">
        <About2 />
      </div>
  )
}
export default AboutTheMun
