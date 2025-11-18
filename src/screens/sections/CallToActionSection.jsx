import React from "react";

const CallToActionSection = () => {
  return (
    <section className="relative w-full py-16 px-4 md:px-8 lg:px-40">
      <div className="relative w-full max-w-[1600px] mx-auto rounded-[50px] bg-[linear-gradient(150deg,rgba(213,178,125,1)_0%,rgba(142,101,58,1)_100%)] px-8 py-20 md:py-24 lg:py-[79px] translate-y-[-1rem] animate-fade-in opacity-0">

        <h2 className="w-full max-w-[867px] mx-auto font-normal text-black text-4xl md:text-6xl lg:text-[80px] text-center tracking-[-1.92px] leading-tight lg:leading-[88px] mb-8 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <span>Ready to Get </span>
          <span className="italic">Pre-Qualified?</span>
        </h2>

        <p className="w-full max-w-[1190px] mx-auto font-normal text-black text-lg md:text-xl text-center leading-8 mb-9 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          Use your DSCR calculation to get pre-qualified for investment property financing.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col items-center gap-[25px] mb-[85px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
          
          {/* Primary Button */}
          <button className="w-full max-w-[280px] h-[60px] bg-black hover:bg-black/90 rounded-[10px] font-bold text-white text-xl tracking-[-0.60px] leading-8 transition-colors">
            GET PRE-QUALIFIED NOW
          </button>

          {/* Outline Button */}
          <button className="w-full max-w-[460px] h-[60px] border border-black bg-transparent hover:bg-black/5 rounded-[10px] font-bold text-black text-xl tracking-[-0.60px] leading-8 transition-colors">
            DOWNLOAD DEAL ANALYSIS SPREADSHEET
          </button>
        </div>

        <p className="w-full max-w-[867px] mx-auto font-normal text-black text-xl text-center tracking-[-0.12px] leading-[22px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
          Questions? Call Phone +1 917-938-7126 or
          <span className="font-bold"> Book a Strategy Call</span>
        </p>

      </div>
    </section>
  );
};

export default CallToActionSection;
