const calculators = [
  {
    title: (
      <>
        Cash-on-Cash <br />
        Return Calculator
      </>
    ),
    description:
      "Calculate your annual return on actual cash invested in the property.",
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-2.svg",
    delay: "200ms",
  },
  {
    title: (
      <>
        Cap Rate <br />
        Calculator
      </>
    ),
    description:
      "Determine the capitalization rate and property value for investment analysis.",
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-4.svg",
    delay: "400ms",
  },
  {
    title: (
      <>
        BRRRR <br />
        Calculator
      </>
    ),
    description:
      "Calculate capital recycling and returns for the Buy-Rehab-Rent-Refinance-Repeat strategy.",
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-6.svg",
    delay: "600ms",
  },
  {
    title: (
      <>
        Rental Property <br />
        Analyzer
      </>
    ),
    description:
      "Comprehensive analysis tool with DSCR, Cap Rate, Cash-on-Cash, IRR, and more.",
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-8.svg",
    delay: "800ms",
  },
  {
    title: (
      <>
        Fix &amp; Flip <br />
        Calculator
      </>
    ),
    description:
      "Calculate profitability for house flipping projects including purchase, rehab, and sale costs.",
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-7.svg",
    delay: "1000ms",
  },
  {
    title: (
      <>
        ARV <br />
        Calculator
      </>
    ),
    description:
      "Estimate After Repair Value using comparable sales data for fix and flip analysis.",
    icon: "https://c.animaapp.com/mi4haxfkaYNgbU/img/layer-1-3.svg",
    delay: "1200ms",
  },
];

const AdditionalCalculatorsSection = () => {
  return (
    <section className="w-full py-20 px-4">
      <div className="max-w-[1600px] mx-auto">
        <h2 className="translate-y-[-1rem] animate-fade-in opacity-0 mb-[117px] text-6xl text-center leading-[60px] text-white font-normal tracking-[-1.08px]">
          <span>Other Investment </span>
          <span className="italic text-white">&nbsp;</span>
          <span className="italic text-[#6a6a6a]">Property Calculators</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {calculators.map((calculator, index) => (
            <div
              key={index}
              className="translate-y-[-1rem] animate-fade-in opacity-0 bg-[#17171799] rounded-[20px] border-none overflow-hidden"
              style={{ "--animation-delay": calculator.delay }}
            >
              <div className="relative p-[51px] h-[400px] flex flex-col">
                <img
                  className="absolute top-10 right-[51px] w-[85px] h-[85px]"
                  src={calculator.icon}
                  alt="Calculator icon"
                />

                <h3 className="mt-[25px] mb-[30px] text-white text-[35px] italic leading-[45px] tracking-[-1.35px]">
                  {calculator.title}
                </h3>

                <p className="mb-auto text-white text-xl leading-7">
                  {calculator.description}
                </p>

                <button className="h-auto w-[252px]  mt-[40px] bg-[linear-gradient(150deg,rgba(213,178,125,1)_0%,rgba(142,101,58,1)_100%)] hover:opacity-90 transition-opacity rounded-[10px] py-[21px] px-[17px] text-white font-bold text-lg">
                  USE CALCULATOR
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AdditionalCalculatorsSection;
