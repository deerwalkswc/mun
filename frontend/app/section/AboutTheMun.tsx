import React from 'react'
import About2 from '../components/AboutPage/InfoCards'
import { withBasePath } from '../utils/withBasePath'

function AboutTheMun() {
  return (
    <div
      className="justify-center items-center flex font-generalsans flex-col bg-no-repeat bg-cover bg-top"
      style={{ backgroundImage: `url(${withBasePath("/images/about.svg")})` }}
    >
      <About2 />
    </div>
  )
}
export default AboutTheMun
