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
      className="w-full max-md:h-[calc(100vh-10vh)] min-h-[45rem] h-screen max-md:mt-[40px]
    justify-center items-center flex font-generalsans flex-col gap-4
    bg-no-repeat bg-cover bg-center"
      style={{ backgroundImage: `url(${withBasePath("/images/hero.webp")})` }}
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
