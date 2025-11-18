import React from "react";

const CalculationResultSection = () => {
  return (
    <div className="max-w-[590px]  bg-[#171717cc] rounded-[20px] border-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
      <div className="p-0">
        <div className="flex items-center justify-between gap-8 px-[50px] py-[35px]">
          <div className="flex-1 max-w-[237px] relative">
            <img
              className="absolute top-2.5 left-0 w-1 h-[81px]"
              alt="Line"
              src="https://c.animaapp.com/mi4haxfkaYNgbU/img/line-26.svg"
            />

            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-center font-bold text-white text-[100px] tracking-[-3px] leading-[100px] whitespace-nowrap">
                1.XX
              </div>

              <div className="pl-[25px] font-normal text-white text-[22px] leading-[35.2px] whitespace-nowrap">
                Your <span className="font-bold">DSCR Score</span>
              </div>
            </div>
          </div>

          <img
            className="w-[105px] h-[105px] flex-shrink-0"
            alt="Layer"
            src="https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-5.svg"
          />
        </div>
      </div>
    </div>
  );
};

export default CalculationResultSection;
