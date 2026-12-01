import React from "react";

const HeaderTitle = () => {
  return (
    <div
      className="w-[50.5rem] h-auto mx-[57px]  
    text-weight-[700] text-[80px] 
    letter-spacing-[-1.5px] 
    text-white flex items-center 
    justify-center gap-[1rem] font-bold font-generalsans"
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
