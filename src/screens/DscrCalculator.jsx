import AdditionalCalculatorsSection from "./sections/AdditionalCalculatorsSection";
import BreakdownDisplaySection from "./sections/BreakdownDisplaySection";
import CalculationResultSection from "./sections/CalculationResultSection";
import CallToActionSection from "./sections/CallToActionSection";
import FaqSection from "./sections/FaqSection";
import FooterSection from "./sections/FooterSection";
import ImprovementTipsSection from "./sections/ImprovementTipsSection";
import InputFormSection from "./sections/InputFormSection";
import IntroductoryTextSection from "./sections/IntroductoryTextSection";
import NavigationBarSection from "./sections/NavigationBarSection";
import StepByStepGuideSection from "./sections/StepByStepGuideSection";
import UnderstandingDSCRSection from "./sections/UnderstandingDSCRSection";

export const DscrCalculator = () => {
  return (
    <div className="bg-black  overflow-hidden relative">
      {/* Banner / Hero Background Image */}
      <div
        className="w-full h-[450px] bg-cover bg-center bg-no-repeat re"
        style={{
          backgroundImage:
            "url('https://c.animaapp.com/mi4haxfkaYNgbU/img/banner.png')",
        }}
      >
        <NavigationBarSection />

        <IntroductoryTextSection />
      </div>


      <InputFormSection />
      {/* <div className="flex gap-14 mx-auto justify-center max-w-7xl">

        <div className="flex flex-col gap-14">
          <CalculationResultSection />

          <BreakdownDisplaySection />
        </div>
      </div> */}

      <UnderstandingDSCRSection />

      <ImprovementTipsSection />

      <StepByStepGuideSection />

      <AdditionalCalculatorsSection />

      <FaqSection />

      <CallToActionSection />

      <FooterSection />
    </div>
  );
};
