import React from "react";

const HeaderTitle = () => {
  return (
    <div
      className="w-auto h-auto  text-[55px] md:text-[70px] 
    letter-spacing-[-1.5px] 
    text-white items-center 
    justify-center font-bold font-generalsans flex flex-col gap-0
    md:flex-row md:gap-[1rem] text-center md:text-left"
    >
      <p>DEERWALK</p>
      <p
        className="bg-gradient-to-b from-[#023D95] from-[19%] to-[#011D5A] bg-clip-text 
      text-transparent [-webkit-text-stroke:2px_white] "
      >
        MUN 4.0
      </p>
    </div>
  );
};

export default HeaderTitle;
