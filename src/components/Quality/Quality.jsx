import qualityData from "./qualityData";
import QualityProcess from "./QualityProcess";
import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import qualityImage from "../../assets/images/products/quality.png";

const Quality = () => {
  return (
    <Section background="white" className="relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-green-100/40 blur-[120px]" />
      <div className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-lime-100/40 blur-[120px]" />

      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[560px_1fr]">
          {/* LEFT IMAGE */}
          <div className="relative lg:mt-62">
            <div className="group relative overflow-hidden rounded-[36px] border border-green-100 bg-white shadow-[0_30px_80px_rgba(0,0,0,0.15)]">
              <img
                src={qualityImage}
                alt="Quality Standards"
                className="h-[780px] w-full object-cover transition-all duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

         

              {/* Bottom Content */}
              <div className="absolute bottom-8 left-8 right-8">
                <p className="mb-3 text-sm font-bold uppercase tracking-[6px] text-green-300">
                  PREMIUM QUALITY
                </p>

                <h2 className="text-4xl font-black leading-tight text-white">
                  From Farm
                  <br />
                  To Global Market
                </h2>

                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rounded-full border border-white/30 bg-white/15 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
                    100% Natural
                  </span>

                  <span className="rounded-full border border-white/30 bg-white/15 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
                    ISO Certified
                  </span>

                  <span className="rounded-full border border-white/30 bg-white/15 px-5 py-2 text-sm font-medium text-white backdrop-blur-md">
                    Export Ready
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="lg:-mt-18">
            <SectionHeader
              badge="Quality Standards"
              title="Committed to Excellence & Global Quality"
              description="Every product undergoes strict quality control, modern processing, hygienic packaging and international inspection to ensure maximum freshness and customer satisfaction."
            />

            <div className="mt-12 h-[520px] overflow-y-auto pr-4 custom-scrollbar space-y-8">
  {qualityData.map((item, index) => (
    <QualityProcess
      key={item.id}
      item={item}
      index={index}
      isLast={index === qualityData.length - 1}
    />
  ))}
</div>
          </div>
        </div>
      </Container>
    </Section>
  );
};

export default Quality;