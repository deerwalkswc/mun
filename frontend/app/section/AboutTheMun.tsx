import React from 'react'
import InfoCards from '../components/AboutPage/InfoCards'
import Image from 'next/image'

function AboutTheMun() {
  return (
  
      <div
      className="justify-center items-center flex font-generalsans flex-col bg-[url('/images/about.svg')] bg-no-repeat bg-contain bg-center">
        <InfoCards />
      </div>
  )
}
export default AboutTheMun