import React from "react";

const steps = [
  {
    number: "01",
    title: "Calculate Net Operating Income (NOI)",
    items: [
      { label: "Monthly Rental Income:", value: "$3,000" },
      { label: "Monthly Property Taxes:", value: "-$250" },
      { label: "Monthly Insurance:", value: "-$150" },
      { label: "Monthly HOA:", value: "-$100" },
      { label: "Net Operating Income (NOI):", value: "$2,500", isBold: true },
    ],
  },
  {
    number: "02",
    title: "Identify Total Debt Service",
    items: [
      { label: "Monthly Loan Payment (P&I)", value: "$2,000", isBold: true },
    ],
  },
  {
    number: "03",
    title: "Calculate DSCR",
    items: [
      { label: "DSCR =", value: "NOI ÷ Debt Service", isBold: true },
      { label: "DSCR =", value: "$2,500 ÷ $2,000", isBold: true },
      { label: "DSCR =", value: "1.25", isBold: true },
    ],
  },
];

const StepByStepGuideSection = () => {
  return (
    <section className="relative w-full py-16 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
      <div className="container mx-auto px-4 max-w-[1040px]">
        
        {/* Heading */}
        <h2 className="mb-12 [font-family:'IvyOra_Display-Regular',Helvetica] font-normal text-[55px] tracking-[-1.65px] leading-[55px]">
          <span className="text-white tracking-[-0.91px]">
            The DSCR Formula:{" "}
          </span>
          <span className="[font-family:'IvyOra_Display-RegularItalic',Helvetica] italic text-[#6a6a6a] tracking-[-0.91px]">
            Step-by-Step Breakdown
          </span>
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8 lg:gap-12">
          
          {/* Steps Left Side */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="bg-transparent border-none shadow-none translate-y-[-1rem] animate-fade-in opacity-0"
                style={{ "--animation-delay": `${400 + index * 200}ms` }}
              >
                <div className="p-0">
                  <div className="flex gap-6">
                    
                    {/* Step Number Icon */}
                    <div className="flex-shrink-0 w-[60px] h-[60px] rounded-[33.47px] bg-[linear-gradient(150deg,rgba(213,178,125,1)_0%,rgba(142,101,58,1)_100%)] flex items-center justify-center">
                      <span className="[font-family:'IvyOra_Display-MediumItalic',Helvetica] font-medium italic text-white text-[23.4px] leading-[25.8px]">
                        {step.number}
                      </span>
                    </div>

                    {/* Step Content */}
                    <div className="flex-1">
                      <h3 className="mb-4 [font-family:'IvyOra_Display-Regular',Helvetica] font-normal text-white text-[35px] tracking-[-1.05px] leading-[38.5px]">
                        {step.title}
                      </h3>

                      <div className="space-y-0">
                        {step.items.map((item, itemIndex) => (
                          <div
                            key={itemIndex}
                            className="flex justify-between [font-family:'Manrope',Helvetica] text-white text-[22px] leading-[39.6px]"
                          >
                            <span className="font-normal">{item.label}</span>
                            <span className={item.isBold ? "font-bold" : "font-bold"}>
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Vertical Separator */}
          <div className="hidden lg:block h-[583px] bg-white/10 w-px" />

          <div className="lg:col-start-3" />
        </div>

        {/* Text Explanation */}
        <div className="mt-12 [font-family:'Manrope',Helvetica] font-normal text-white text-xl tracking-[-0.60px] leading-7 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1000ms]">
          <p className="mb-4">
            <span className="font-bold tracking-[-0.12px]">Interpretation: </span>
            <span className="tracking-[-0.12px]">
              A DSCR of 1.25 means the property generates $1.25 for every $1.00 needed to cover the mortgage. This is a 25% cushion, which lenders view favorably.
            </span>
          </p>

          <p className="mb-4">
            <span className="font-bold tracking-[-0.12px]">What's NOT Included in DSCR:</span>
            <span className="tracking-[-0.12px]">
              &nbsp;&nbsp;Maintenance and repairs, Vacancy costs, Property management fees, CapEx reserves & Utilities (unless tenant-paid)
            </span>
          </p>

          <p>
            <span className="font-bold tracking-[-0.12px]">Note: </span>
            <span className="tracking-[-0.12px]">
              While DSCR only considers taxes, insurance, and HOA as expenses, smart investors account for ALL expenses when analyzing deals. Use our Rental Property Analyzer for comprehensive analysis.
            </span>
          </p>
        </div>

        {/* Bottom Separator */}
        <div className="mt-12 bg-white/10 h-px translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:1200ms]" />
      </div>
    </section>
  );
};

export default StepByStepGuideSection;
