import React, { useState } from "react";

const faqData = [
  {
    id: 1,
    question: "Is this calculator accurate?",
    answer:
      "Yes. This calculator uses the standard DSCR formula used by most lenders. However, final approval may vary depending on lender-specific guidelines.",
  },
  {
    id: 2,
    question: "Why doesn't the calculator include maintenance, ...",
    answer:
      "Maintenance, CapEx, and irregular expenses vary by property. Most lenders exclude them from DSCR calculations, so we follow the same standard approach.",
  },
  {
    id: 3,
    question: "How do lenders determine rental income for DSCR?",
    answer:
      "Lenders usually use the lower of actual lease income or market rent from an appraisal. Some apply a vacancy factor such as using 90% of gross rent.",
  },
  {
    id: 4,
    question: "Can I use this for a property I don't own yet?",
    answer:
      "Yes. Many investors use DSCR calculators to estimate performance for properties they are planning to purchase.",
  },
  {
    id: 5,
    question: "What if my DSCR is below 1.0?",
    answer:
      "A DSCR below 1.0 means the income cannot fully cover debt payments. Lenders may decline or require a larger down payment.",
  },
  {
    id: 6,
    question: "Does a higher DSCR always mean a better investment?",
    answer:
      "Not always. A higher DSCR means better cash flow, but investors also consider appreciation, expenses, and market conditions.",
  },
];

const FaqSection = () => {
  const [openItem, setOpenItem] = useState(null);

  const toggle = (id) => {
    setOpenItem((prev) => (prev === id ? null : id));
  };

  return (
    <section className="w-full py-16 px-4 opacity-0 translate-y-[-1rem] animate-fade-in [--animation-delay:400ms]">
      <div className="max-w-[1240px] mx-auto">
        <header className="flex justify-center mb-16">
          <h2 className="[font-family:'IvyOra_Display-Regular',Helvetica] font-normal text-6xl text-center leading-[60px]">
            <span className="text-white">DSCR Calculator </span>
            <span className="italic text-[#6a6a6a]">FAQ</span>
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {faqData.map((faq, index) => (
            <div
              key={faq.id}
              className="opacity-0 translate-y-[-1rem] animate-fade-in"
              style={{ animationDelay: `${600 + index * 100}ms` }}
            >
              <div
                onClick={() => toggle(faq.id)}
                className="cursor-pointer flex justify-between items-center pb-4"
              >
                <span className="[-webkit-text-stroke:1px_#454545] text-white font-normal text-[22px] leading-[22px]">
                  {faq.question}
                </span>
                <span
                  className={`text-white text-xl transition-transform ${
                    openItem === faq.id ? "rotate-180" : ""
                  }`}
                >
                  ▼
                </span>
              </div>

              {/* Answer */}
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openItem === faq.id ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-white/80 text-[16px] leading-[26px] mb-4">
                  {faq.answer}
                </p>
              </div>

              <div className="w-full h-px bg-white/20" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
