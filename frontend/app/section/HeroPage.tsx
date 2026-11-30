import React from 'react'
import DateAddress from '../components/hero/DateAddress'
import HeadersTitle from '../components/hero/HeaderTitle'
import Quote from '../components/hero/Quote'
import Diplomat from '../components/hero/Diplomat'

function HeroPage() {
  return (
    <div
  className="w-auto h-[751px]  justify-center items-center flex flex-col">
  <HeadersTitle />
  <Diplomat />
  <Quote />
  <DateAddress />
</div>
  )
}

export default HeroPage