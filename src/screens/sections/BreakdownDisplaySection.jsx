import React from "react";

const BreakdownDisplaySection = () => {
  const breakdownRows = [
    {
      label: "Net Operating Income (NOI)",
      description: "Rental Income - Expenses",
      value: "$",
    },
    {
      label: "Debt Service",
      description: "Monthly Loan Payment",
      value: "$",
    },
    {
      label: "Monthly Cash Flow",
      description: "NOI - Debt Service",
      value: "$",
    },
    {
      label: "Annual Cash Flow",
      description: "Monthly × 12",
      value: "$",
    },
  ];

  return (
    <section className="w-full relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
      <h2 className="font-normal text-white text-[40px] tracking-[-1.20px] leading-[48px] mb-[25px]">
        Breakdown Display
      </h2>

      {/* Card Replacement */}
      <div className="rounded-[20px] border border-[#313131] bg-transparent mb-10">
        {/* CardContent Replacement */}
        <div className="p-0">
          <div className="flex flex-col px-[45px] py-[35px]">
            {breakdownRows.map((row, index) => (
              <div key={index} className="flex flex-col">
                <div className="flex items-start justify-between min-h-[54px]">
                  <div className="w-[187px] font-bold text-white text-[22px] tracking-[-0.66px] leading-[26.4px]">
                    {row.label}
                  </div>

                  <div className="w-[250px] font-normal text-white text-[22px] tracking-[-0.66px] leading-[26.4px]">
                    {row.description}
                  </div>

                  <div className="w-[171px] font-normal text-white text-[22px] tracking-[-0.66px] leading-[26.4px]">
                    {row.value}
                  </div>
                </div>

                {/* Separator Replacement */}
                {index < breakdownRows.length - 1 && (
                  <div className="my-[30px] w-full h-[1px] bg-[#313131]" />
                )}
              </div>
            ))}

            {/* Extra separator */}
            <div className="my-[27px] w-full h-[1px] bg-[#313131]" />

            <div className="flex items-start justify-between gap-4">
              <div className="w-[347px] font-bold text-white text-[22px] tracking-[-0.66px] leading-[26.4px]">
                Estimated Maximum Loan Amount
              </div>

              <div className="w-[257px] font-normal text-white text-[22px] tracking-[-0.66px] leading-[28.6px]">
                Based on your income and a 1.25 DSCR
              </div>

              <div className="w-[171px] font-normal text-white text-[22px] tracking-[-0.66px] leading-[26.4px]">
                $
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Buttons Without UI Component */}
      <div className="flex gap-[23px] mb-[25px]">
        <button className="h-[60px] w-[480px] bg-[linear-gradient(150deg,rgba(213,178,125,1)_0%,rgba(142,101,58,1)_100%)] rounded-[10px] font-bold text-white text-xl tracking-[-0.60px] leading-8 hover:opacity-90 transition-opacity">
          GET PRE-QUALIFIED WITH THIS PROPERTY 
        </button>

        <button className="h-[60px] w-60 border border-[#c8a16e] bg-transparent rounded-[10px] font-bold text-[#c8a16e] text-xl tracking-[-0.60px] leading-8 hover:bg-[#c8a16e]/10 transition-colors">
          EMAIL MY RESULTS
        </button>
      </div>

      <button className="font-normal text-white text-lg leading-[28.8px] mb-[33px] hover:underline transition-all bg-transparent p-0 cursor-pointer">
        Save &amp; Compare Another Property
      </button>

      {/* Final Separator */}
      <div className="w-full h-[1px] bg-[#313131]" />
    </section>
  );
};

export default BreakdownDisplaySection;
