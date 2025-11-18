import React, { useState } from "react";

const DSCRCalculator = () => {
  const [formData, setFormData] = useState({
    rentalIncome: "",
    propertyTaxes: "",
    insurance: "",
    hoaFees: "",
    loanPayment: "",
  });

  const [results, setResults] = useState(null);

  const handleInputChange = (field, value) => {
    // Only allow numbers and decimal point
    const numericValue = value.replace(/[^0-9.]/g, "");
    setFormData({ ...formData, [field]: numericValue });
  };

  const calculateDSCR = () => {
    const income = parseFloat(formData.rentalIncome) || 0;
    const taxes = parseFloat(formData.propertyTaxes) || 0;
    const ins = parseFloat(formData.insurance) || 0;
    const hoa = parseFloat(formData.hoaFees) || 0;
    const loan = parseFloat(formData.loanPayment) || 0;

    if (income === 0 || loan === 0) {
      alert("Please enter at least Rental Income and Loan Payment");
      return;
    }

    const totalExpenses = taxes + ins + hoa;
    const noi = income - totalExpenses;
    const dscr = noi / loan;
    const monthlyCashFlow = noi - loan;
    const annualCashFlow = monthlyCashFlow * 12;

    // Calculate max loan amount based on 1.25 DSCR
    const maxLoanPayment = noi / 1.25;
    // Assuming 30-year mortgage at 7% interest rate
    const monthlyRate = 0.07 / 12;
    const numPayments = 360;
    const maxLoanAmount =
      maxLoanPayment *
      ((Math.pow(1 + monthlyRate, numPayments) - 1) /
        (monthlyRate * Math.pow(1 + monthlyRate, numPayments)));

    setResults({
      dscr: dscr.toFixed(2),
      noi: noi.toFixed(2),
      debtService: loan.toFixed(2),
      monthlyCashFlow: monthlyCashFlow.toFixed(2),
      annualCashFlow: annualCashFlow.toFixed(2),
      maxLoanAmount: maxLoanAmount.toFixed(2),
    });
  };

  const handleReset = () => {
    setFormData({
      rentalIncome: "",
      propertyTaxes: "",
      insurance: "",
      hoaFees: "",
      loanPayment: "",
    });
    setResults(null);
  };

  const formSections = [
    {
      title: "PROPERTY INCOME",
      fields: [
        { label: "Monthly Rental Income", field: "rentalIncome", placeholder: "000" },
      ],
    },
    {
      title: "PROPERTY EXPENSES",
      fields: [
        { label: "Monthly Property Taxes", field: "propertyTaxes", placeholder: "000" },
        { label: "Monthly Insurance", field: "insurance", placeholder: "000" },
        {
          label: "Monthly HOA Fees",
          field: "hoaFees",
          optional: true,
          placeholder: "000",
        },
      ],
    },
    {
      title: "DEBT SERVICE",
      fields: [
        { label: "Monthly Loan Payment (P&I)", field: "loanPayment", placeholder: "000" },
      ],
    },
  ];

  const breakdownRows = [
    {
      label: "Net Operating Income (NOI)",
      description: "Rental Income - Expenses",
      value: results ? `${results.noi}` : "$XXX",
    },
    {
      label: "Debt Service",
      description: "Monthly Loan Payment",
      value: results ? `${results.debtService}` : "$XXX",
    },
    {
      label: "Monthly Cash Flow",
      description: "NOI - Debt Service",
      value: results ? `${results.monthlyCashFlow}` : "$XXX",
    },
    {
      label: "Annual Cash Flow",
      description: "Monthly × 12",
      value: results ? `${results.annualCashFlow}` : "$XXX",
    },
  ];

  return (
    <div className="min-h-screen bg-black p-8">
      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-1rem);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          animation-delay: var(--animation-delay, 0ms);
        }
      `}</style>

      <div className="flex gap-14 mx-auto justify-center max-w-7xl">
        {/* Input Form Section */}
        <section className="w-full max-w-[452px] relative">
          <div className="bg-[#171717cc] rounded-[20px] border border-[#242424] shadow-[10px_25px_50px_#69696926] backdrop-blur-sm">
            <div className="p-[45px] flex flex-col gap-[45px]">
              {formSections.map((section, sectionIndex) => (
                <div
                  key={sectionIndex}
                  className="flex flex-col gap-[25px] translate-y-[-1rem] animate-fade-in opacity-0"
                  style={{ "--animation-delay": `${sectionIndex * 200}ms` }}
                >
                  <h2 className="font-bold text-[#ffdea4] text-lg">
                    {section.title}
                  </h2>

                  {section.fields.map((field, fieldIndex) => (
                    <div key={fieldIndex} className="flex flex-col gap-[14px]">
                      <label className="font-semibold text-white text-lg">
                        {field.label}{" "}
                        {field.optional && (
                          <span className="text-[#9b9da2] font-normal">
                            (Optional)
                          </span>
                        )}
                      </label>

                      <div className="relative">
                        <div className="absolute top-[3px] left-0 font-bold text-white text-[22px] pointer-events-none">
                          $
                        </div>

                        <input
                          type="text"
                          placeholder={field.placeholder}
                          value={formData[field.field]}
                          onChange={(e) =>
                            handleInputChange(field.field, e.target.value)
                          }
                          className="w-full bg-transparent border-0 border-b border-[#242424] rounded-none pl-6 pb-2 pr-10 h-auto text-lg text-white placeholder:text-[#9b9da2] focus:outline-none focus:border-[#ffdea4] transition-colors"
                        />

                        <img
                          className="absolute top-[6px] right-0 w-[18px] h-[18px]"
                          alt="Edit"
                          src="https://c.animaapp.com/mi4haxfkaYNgbU/img/vector.svg"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}

              <div
                className="flex flex-col gap-5 translate-y-[-1rem] animate-fade-in opacity-0"
                style={{ "--animation-delay": "600ms" }}
              >
                <button
                  onClick={calculateDSCR}
                  className="w-full h-[60px] bg-[linear-gradient(150deg,rgba(213,178,125,1)_0%,rgba(142,101,58,1)_100%)] hover:opacity-90 rounded-[10px] font-bold text-white text-[17px] transition-opacity"
                >
                  CALCULATE MY DSCR
                </button>

                <button
                  onClick={handleReset}
                  className="text-white text-lg text-center hover:text-[#ffdea4] transition-colors bg-transparent border-0"
                >
                  Clear &amp; Start Over
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Results Section */}
        <div className="flex flex-col gap-14">
          {/* Calculation Result Section */}
          <div className="max-w-[590px] bg-[#171717cc] rounded-[20px] border-0 translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
            <div className="p-0">
              <div className="flex items-center justify-between gap-8 px-[50px] py-[35px]">
                <div className="flex-1 max-w-[237px] relative">
                  <img
                    className="absolute top-2.5 left-0 w-1 h-[54px]"
                    alt="Line"
                    src="https://c.animaapp.com/mi4haxfkaYNgbU/img/line-26.svg"
                  />

                  <div className="flex flex-col gap-2.5">   
                    <div className="flex items-center  pl-5 font-bold text-white text-[70px] tracking-[-3px] leading-[60px] whitespace-nowrap">
                      {results ? results.dscr : "1.XX"}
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

          {/* Breakdown Display Section */}
          <section className="w-full relative translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <h2 className="font-normal text-white text-[40px] tracking-[-1.20px] leading-[48px] mb-[25px]">
              Breakdown Display
            </h2>

            <div className="rounded-[20px] border border-[#313131] bg-transparent mb-10">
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

                      {index < breakdownRows.length - 1 && (
                        <div className="my-[30px] w-full h-[1px] bg-[#313131]" />
                      )}
                    </div>
                  ))}

                  <div className="my-[27px] w-full h-[1px] bg-[#313131]" />

                  <div className="flex items-start justify-between gap-4">
                    <div className="w-[347px] font-bold text-white text-[22px] tracking-[-0.66px] leading-[26.4px]">
                      Estimated Maximum Loan Amount
                    </div>

                    <div className="w-[257px] font-normal text-white text-[22px] tracking-[-0.66px] leading-[28.6px]">
                      Based on your income and a 1.25 DSCR
                    </div>

                    <div className="w-[171px] font-normal text-white text-[22px] tracking-[-0.66px] leading-[26.4px]">
                      {results ? `${results.maxLoanAmount}` : "$XXX"}
                    </div>
                  </div>
                </div>
              </div>
            </div>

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

            <div className="w-full h-[1px] bg-[#313131]" />
          </section>
        </div>
      </div>
    </div>
  );
};

export default DSCRCalculator;