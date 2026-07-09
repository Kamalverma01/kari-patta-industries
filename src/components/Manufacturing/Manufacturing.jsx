import processData from "./processData";
import ProcessCard from "./ProcessCard";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";
import { useState } from "react";
import ProcessModal from "./ProcessModal";


const Manufacturing = () => {
  const [selectedProcess, setSelectedProcess] = useState(null);
  const carouselProcesses = [...processData, ...processData];

  return (
    <section className="relative overflow-hidden bg-white pt-10 pb-24">
      {/* Background Decoration */}
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-green-100/40 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-green-200/30 blur-3xl"></div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="Manufacturing Process"
          title="From Farm to Global Market"
          description="Every product goes through a carefully managed manufacturing process to ensure freshness, quality, hygiene, and international export standards."
        />

        <div className="mx-auto max-w-[65.5rem] overflow-hidden">
          <div className="auto-scroll-track flex w-max gap-5">
            {carouselProcesses.map((process, index) => (
              <div
                key={`${process.id}-${index}`}
                className="w-[calc(100vw-3rem)] shrink-0 sm:w-[20rem] lg:w-[21rem]"
              >
                <ProcessCard
                  process={process}
                  index={index % processData.length}
                  onLearnMore={() => setSelectedProcess(process)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProcessModal
        process={selectedProcess}
        onClose={() => setSelectedProcess(null)}
      />
    </section>
  );
};

export default Manufacturing;
