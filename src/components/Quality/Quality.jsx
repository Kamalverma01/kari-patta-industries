import { useState } from "react";
import qualityData from "./qualityData";
import QualityCard from "./QualityCard";
import QualityModal from "./QualityModal";
import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

const Quality = () => {
  const [selectedQuality, setSelectedQuality] = useState(null);

  return (
    <Section background="white" className="relative overflow-hidden">

      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-green-100/40 blur-3xl"></div>
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-lime-100/40 blur-3xl"></div>

      <Container>
        <SectionHeader
          badge="Quality Standards"
          title="Committed to Excellence & Global Quality"
          description="Every product undergoes strict quality control, modern processing, hygienic packaging and international inspection to ensure maximum freshness and customer satisfaction."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {qualityData.map((item, index) => (
            <QualityCard
              key={item.id}
              item={item}
              index={index}
              onLearnMore={() => setSelectedQuality(item)}
            />
          ))}
        </div>
      </Container>

      <QualityModal
        quality={selectedQuality}
        onClose={() => setSelectedQuality(null)}
      />
    </Section>
  );
};

export default Quality;