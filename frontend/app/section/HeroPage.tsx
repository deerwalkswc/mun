import React from "react";
import DateAddress from "../components/hero/DateAddress";
import HeadersTitle from "../components/hero/HeaderTitle";
import Quote from "../components/hero/Quote";
import Diplomat from "../components/hero/Diplomat";
import HeroRegisterButton from "../components/hero/HeroRegisterButton";
import TimeDeadline from "../components/hero/TimeDeadline";
import { withBasePath } from "../utils/withBasePath";

function HeroPage() {
  return (
    <div
      className="w-full h-[600px] max-md:mt-[40px] md:h-[751px]  
    justify-center items-center flex font-generalsans flex-col 
    bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${withBasePath("/images/hero.svg")})` }}
    >
      <Diplomat />
      <HeadersTitle />
      <Quote />
      <DateAddress />
      <TimeDeadline />
    </div>
  );
}

export default HeroPage;
