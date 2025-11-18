import React from "react";

const dscrCards = [
  {
    title: "DSCR ≥ 1.25",
    subtitle: "(Excellent)",
    description:
      "Your property generates 25% more income than needed to cover the mortgage. This is considered strong cash flow.",
    benefits: [
      "You'll likely qualify easily",
      "Best rates available",
      "More lender options",
      "Lower down payment possible",
      "Strong investment property",
    ],
  },
  {
    title: "DSCR 1.0 - 1.24",
    subtitle: "(Good)",
    description:
      "Your property generates enough income to cover the mortgage, with some cushion. This meets most lender minimums.",
    benefits: [
      "You likely qualify",
      "Rates may be slightly higher",
      "20-25% down may be required",
      "Acceptable cash flow",
      "Room for improvement",
    ],
  },
  {
    title: "DSCR < 1.0",
    subtitle: "(Needs Work)",
    description:
      "Your property doesn't generate enough income to cover the mortgage payment. Most lenders won't approve.",
    benefits: [
      "Unlikely to qualify currently",
      "Need to improve numbers",
      "Consider larger down payment",
      "Increase rent if possible",
      "May need different property",
    ],
  },
];

const UnderstandingDSCRSection = () => {
  return (
    <section className="w-full py-16 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="[font-family:'IvyOra_Display-Regular',Helvetica] font-normal text-[55px] tracking-[-1.65px] leading-[55px] text-center mb-12 translate-y-[-1rem] animate-fade-in opacity-0">
          <span className="text-white tracking-[-0.91px]">Understanding Your </span>
          <span className="[font-family:'IvyOra_Display-RegularItalic',Helvetica] italic text-[#6a6a6a] tracking-[-0.91px]">
            DSCR Results
          </span>
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9 mb-12">
          {dscrCards.map((card, index) => (
            <div
              key={index}
              className="bg-[#17171799] border-none rounded-[20px] translate-y-[-1rem] animate-fade-in opacity-0"
              style={{ "--animation-delay": `${(index + 1) * 200}ms` }}
            >
              <div className="p-[30px]">

                <img
                  className="w-[51px] h-[50px] mb-[30px]"
                  alt="Checkmark"
                  src="https://c.animaapp.com/mi4haxfkaYNgbU/img/checkmark.svg"
                />

                <h3 className="[font-family:'IvyOra_Display-RegularItalic',Helvetica] font-normal italic text-white text-[35px] tracking-[-1.05px] leading-[38.5px] mb-6">
                  {card.title} <br /> {card.subtitle}
                </h3>

                <p className="[font-family:'Manrope',Helvetica] font-normal text-white text-lg leading-[25.2px] mb-[30px]">
                  {card.description}
                </p>

                <div>
                  <p className="[font-family:'Manrope',Helvetica] font-bold text-white text-lg leading-9 mb-2">
                    What This Means:
                  </p>

                  {card.benefits.map((benefit, benefitIndex) => (
                    <div
                      key={benefitIndex}
                      className="flex items-start gap-3 mb-[11px]"
                    >
                      <img
                        className="w-3 h-3.5 mt-2 flex-shrink-0"
                        alt="Polygon"
                        src="https://c.animaapp.com/mi4haxfkaYNgbU/img/polygon-8.svg"
                      />

                      <p className="[font-family:'Manrope',Helvetica] font-normal text-white text-lg leading-[28.8px]">
                        {benefit}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Line */}
        <div
          className="w-full h-px translate-y-[-1rem] animate-fade-in opacity-0"
          style={{ "--animation-delay": "800ms" }}
        >
          <img
            className="w-full h-px object-cover"
            alt="Line"
            src="https://c.animaapp.com/mi4haxfkaYNgbU/img/line-12-2.svg"
          />
        </div>
      </div>
    </section>
  );
};

export default UnderstandingDSCRSection;
