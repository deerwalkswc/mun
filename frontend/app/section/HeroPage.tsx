import React from 'react'
import DateAddress from '../components/hero/DateAddress'
import HeadersTitle from '../components/hero/HeaderTitle'
import Quote from '../components/hero/Quote'

function HeroPage() {
  return (
    <div
  className="w-auto h-[751px] opacity-[52%] bg-black justify-center items-center flex flex-col">
  <HeadersTitle />
  <Quote />
  <DateAddress />
</div>
  )
}

export default HeroPage