import React from "react";

const improvementTips = [
  {
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-1.svg",
    title: "Increase Rental Income",
    tips: [
      "Raise rents to market rate",
      "Add amenities (washer/dryer, parking, storage)",
      "Improve property to justify higher rent",
      "Add income sources (coin laundry, parking fees)",
      "Consider short-term rental (Airbnb) if higher income",
    ],
  },
  {
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/isolation-mode.svg",
    title: "Reduce Property Expenses",
    tips: [
      "Shop insurance for better rates",
      "Appeal property tax assessment",
      "Negotiate lower HOA fees (if possible)",
      "Energy-efficient upgrades to reduce utilities",
      "Self-manage to eliminate PM fees (for calculation purposes)",
    ],
  },
  {
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1.svg",
    title: "Increase Down Payment",
    tips: [
      "Larger down payment = smaller loan = lower payment",
      "20-25% down significantly improves DSCR",
      "Use working capital for additional down payment",
      "Consider using proceeds from another property",
    ],
  },
];

const ImprovementTipsSection = () => {
  return (
    <section className="w-full py-16 px-4">
      <div className="max-w-[1040px] mx-auto">

        {/* Heading */}
        <h2 className="[font-family:'IvyOra_Display-Regular',Helvetica] font-normal text-[55px] tracking-[-1.65px] leading-[55px] text-center mb-[95px] opacity-0 translate-y-[-1rem] animate-fade-in">
          <span className="text-white tracking-[-0.91px]">5 Ways to </span>
          <span className="italic text-[#6a6a6a] tracking-[-0.91px]">Improve</span>
          <span className="text-white tracking-[-0.91px]"> Your DSCR</span>
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-[40px]">
          {improvementTips.map((tip, index) => (
            <div
              key={index}
              className="bg-[#17171799] p-[30px] rounded-[20px] border-0 opacity-0 translate-y-[-1rem] animate-fade-in"
              style={{ animationDelay: `${(index + 1) * 200}ms` }}
            >
              <img className="w-[55px] h-[55px] mb-5" alt={tip.title} src={tip.icon} />

              <h3 className="italic text-white text-[35px] leading-[38px] mb-[19px] [font-family:'IvyOra_Display-RegularItalic',Helvetica]">
                {tip.title}
              </h3>

              <ul className="space-y-2">
                {tip.tips.map((text, tipIndex) => (
                  <li key={tipIndex} className="flex items-start gap-3">
                    <img
                      className="w-3 h-3.5 mt-1.5 flex-shrink-0"
                      alt="Bullet"
                      src="https://c.animaapp.com/mi4haxfkaYNgbU/img/polygon-8.svg"
                    />
                    <span className="text-white text-lg leading-[28.8px] [font-family:'Manrope',Helvetica]">
                      {text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Slider Dots */}
        <div
          className="flex justify-center gap-[31px] mb-[73px] opacity-0 translate-y-[-1rem] animate-fade-in"
          style={{ animationDelay: "800ms" }}
        >
          <div className="bg-[#333333] w-3.5 h-3.5 rounded-[7px]" />
          <div className="bg-[#c8a16e] w-3.5 h-3.5 rounded-[7px]" />
          <div className="bg-[#333333] w-3.5 h-3.5 rounded-[7px]" />
        </div>

        {/* Divider Line */}
        <img
          className="w-full h-px object-cover opacity-0 animate-fade-in"
          style={{ animationDelay: "1000ms" }}
          alt="Divider line"
          src="https://c.animaapp.com/mi4haxfkaYNgbU/img/line-12-2.svg"
        />
      </div>
    </section>
  );
};

export default ImprovementTipsSection;
