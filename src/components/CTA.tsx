import bgImg1 from "../assets/cta/cta-bg-1.webp";
import img1 from "../assets/cta/cta-1.png";

const CTA = () => {
  return (
    <div className="py-14">
      <div className="wrapper">
        <div className="max-w-6xl relative mx-auto before:-translate-x-3 before:-translate-y-3 before:bg-yellowClr before:w-full before:h-full before:absolute before:inset-0 before:z-[1] before:rounded-3xl">
          <img
            src={bgImg1}
            className="brightness-[15%] absolute top-0 left-0 w-full h-full object-cover z-[1] rounded-3xl"
            alt=""
            loading="lazy"
          />
          <div className="flex flex-col-reverse sm:grid grid-cols-2 gap-8 items-center py-7 sm:py-0 px-10 border-8 border-[#252525] rounded-3xl relative z-[2]">
            <div className="space-y-5 max-w-[22rem] mx-auto">
              <h3 className="text2 py-3 border-y-2 border-yellowClr/50">
                Take the Next Step with Alpha Wave Solutions
              </h3>
              <p className="desc">
                We deliver web and app development, AI solutions, data science, and
                full-cycle product builds. From process automation and cloud scaling
                to dashboards and conversational AI, we partner with you from vision
                to deployment so your solutions grow with your business.
              </p>
            </div>
            <div className="w-full flex sm:justify-end">
              <img
                src={img1}
                loading="lazy"
                className="object-contain w-full max-w-[22rem]"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;
