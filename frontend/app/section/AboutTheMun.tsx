import React from 'react'
import Image from 'next/image'
import About2 from '../components/AboutPage/InfoCards'

function AboutTheMun() {
  return (
  
      <div
      className="justify-center items-center flex font-generalsans flex-col bg-[url('/images/about.svg')] bg-no-repeat bg-cover bg-top ">
        <About2 />
      </div>
  )
}
export default AboutTheMun
