import React from "react";

const footerColumns = [
  {
    title: "Products",
    links: [
      "DSCR Loans",
      "Working Capital",
      "Creative Financing",
      "Investment Strategies",
    ],
  },
  {
    title: "Resources",
    links: [
      "Resources Hub",
      "Courses",
      "Calculators",
      "Blogs",
      "FAQs",
      "Glossary",
    ],
  },
  {
    title: "Company",
    links: ["About", "Our Team", "Contact", "Careers"],
  },
  {
    title: "Legal",
    links: [
      "Privacy Policy",
      "Terms & Conditions",
      "NMLS# [Number]",
      "Equal Housing Lender",
    ],
  },
];

 const FooterSection = () => {
  return (
    <footer className="w-full bg-black relative">
      <div className="max-w-[1920px] mx-auto px-[162px] py-[100px]">
        <div className="grid grid-cols-1 lg:grid-cols-[426px_1fr] gap-12 lg:gap-0">
          <div className="flex flex-col translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
            <img
              className="h-[69px] w-[207px]"
              alt="Company Logo"
              src="https://c.animaapp.com/mi4haxfkaYNgbU/img/67709f63669fc8c6f01fff47-group-25-1-1.svg"
            />

            <p className="w-full max-w-[424px] mt-[30px] [font-family:'Manrope',Helvetica] font-normal text-white text-[22px] tracking-[-0.44px] leading-[35.2px]">
              Munoz Ghezlan &amp; Co. Ltd. Elite Financing for Real Estate
              Investors.
            </p>

            <img
              className="h-[40.13px] w-[180.38px] mt-[35px]"
              alt="Social icons"
              src="https://c.animaapp.com/mi4haxfkaYNgbU/img/social-icons.png"
            />
          </div>

          <nav className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-[76px]">
            {footerColumns.map((column, index) => (
              <div
                key={column.title}
                className="flex flex-col gap-5 translate-y-[-1rem] animate-fade-in opacity-0"
                style={{ "--animation-delay": `${(index + 1) * 100}ms` }}
              >
                <h3 className="[font-family:'IvyOra_Display-Regular',Helvetica] font-normal text-[#696969] text-[35px] tracking-[-1.05px] leading-[35px] whitespace-nowrap">
                  {column.title}
                </h3>

                <ul className="[font-family:'Manrope',Helvetica] font-normal text-white text-xl tracking-[-0.40px] leading-10 flex flex-col">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="hover:text-gray-300 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-[120px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:500ms]">
          <p className="[font-family:'Manrope',Helvetica] font-normal text-white text-xl tracking-[-0.40px] leading-10">
            © 2025 Munoz Ghezlan &amp; Co. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
