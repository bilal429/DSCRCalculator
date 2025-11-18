import React from "react";

 const IntroductoryTextSection = () => {
  return (
    <section className="w-full flex flex-col items-center gap-5 py-12 px-4">
<h1 className="max-w-[1240px] text-[80px] text-center tracking-[-3px] leading-[120px] whitespace-nowrap text-white">
  <span className="font-ivyora text-white">Free DSCR</span>

<span className="font-ivyoraItalic text-[#6a6a6a] italic">Calculator</span>

</h1>



      <div className="max-w-[1015px] text-[20px] text-center leading-[33px] [font-family:'Manrope',Helvetica] font-normal text-white tracking-[0] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <span className="font-bold">
          Calculate Your Debt Service Coverage Ratio
          <br />
        </span>
        <span className="[font-family:'Manrope',Helvetica] font-normal text-white text-[18px] tracking-[0] leading-[33px]">     
          See if your investment property qualifies for DSCR financing in 60
          seconds. No signup required.
        </span>
      </div>
    </section>
  );
};

export default IntroductoryTextSection;
