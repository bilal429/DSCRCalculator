import { ChevronDownIcon } from "lucide-react";
import React from "react";

const NavigationBarSection = () => {
  const navigationItems = [
    { label: "Home", hasDropdown: false, isActive: false },
    { label: "Transactions", hasDropdown: false, isActive: false },
    { label: "Services", hasDropdown: true, isActive: false },
    { label: "Investment Strategies", hasDropdown: true, isActive: false },
    { label: "Resources", hasDropdown: true, isActive: true },
    { label: "Locations", hasDropdown: true, isActive: false },
    { label: "Team", hasDropdown: false, isActive: false },
    { label: "Affiliate Program", hasDropdown: false, isActive: false },
    { label: "Contact", hasDropdown: false, isActive: false },
  ];

  return (
    <nav className="relative max-w-7xl  translate-y-[-1rem] animate-fade-in opacity-0 mx-auto ">
      <div className="max-w-[1600px] mx-auto px-4 pt-4">
        <div className="flex items-center justify-between gap-8">
          
          {/* Logo */}
          <img
            className="w-[167px] h-[69px] flex-shrink-0"
            alt="Logo"
            src="https://c.animaapp.com/mi4haxfkaYNgbU/img/67709f63669fc8c6f01fff47-group-25-1.svg"
          />

          {/* Navigation Items */}
          {/* <div className="flex items-center gap-6 flex-1 justify-center translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            {navigationItems.map((item, index) => (
              <button
                key={index}
                className={`flex items-center gap-2.5 [font-family:'IvyOra_Display-Regular',Helvetica] 
                  font-normal text-xl tracking-[0] leading-[24.0px] whitespace-nowrap transition-colors 
                  hover:text-[#ffdea4] ${
                    item.isActive ? "text-[#ffdea4]" : "text-white"
                  }`}
              >
                <span>{item.label}</span>
                {item.hasDropdown && <ChevronDownIcon className="w-3 h-3 mt-0.5" />}
              </button>
            ))}
          </div> */}

          {/* Replaced SHADCN Button with normal button */}
          <button
            className="h-[50px] w-40 bg-[linear-gradient(150deg,rgba(213,178,125,1)_0%,rgba(142,101,58,1)_100%)] 
            rounded-[10px] font-bold text-white text-lg tracking-[0] leading-[18px] flex-shrink-0 
            hover:opacity-90 transition-opacity translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]"
          >
            CALL NOW
          </button>
        </div>

        <img
          className="w-full h-px object-cover mt-[9px]"
          alt="Line"
          src="https://c.animaapp.com/mi4haxfkaYNgbU/img/line-12.svg"
        />
      </div>
    </nav>
  );
};

export default NavigationBarSection;
