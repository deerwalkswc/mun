import React from 'react'
import About2 from '../components/AboutPage/About2'
import { withBasePath } from '../utils/withBasePath'

function AboutTheMun() {
  return (
  
      <div
        className="justify-center items-center flex font-generalsans flex-col bg-no-repeat bg-cover bg-top bg-[#8CCAFF]"
        style={{
          backgroundImage: `linear-gradient(to bottom, transparent calc(62.5vw - 96px), #8CCAFF 62.5vw), url(${withBasePath('/images/about.svg')})`,
        }}
      >
        <About2 />
      </div>
  )
}
export default AboutTheMun
