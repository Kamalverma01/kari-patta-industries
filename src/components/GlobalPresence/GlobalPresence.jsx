import { useState } from "react";
import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import globalData from "./globalData";
import GlobalCard from "./GlobalCard";
import GlobalModal from "./GlobalModal";

const GlobalPresence = () => {
  const [selectedItem, setSelectedItem] = useState(null);

  return (
    <Section background="light" className="relative overflow-hidden">

      {/* Background Decoration */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-green-100/40 blur-3xl"></div>

      <div className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-lime-100/40 blur-3xl"></div>

      <Container>

        <SectionHeader
          badge="Global Presence"
          title="Delivering Excellence Across the Globe"
          description="Our premium curry leaf products are trusted by customers in multiple countries. With export-grade packaging, advanced logistics and international quality standards, we ensure freshness reaches every destination."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {globalData.map((item, index) => (
            <GlobalCard
              key={item.id}
              item={item}
              index={index}
              onLearnMore={() => setSelectedItem(item)}
            />
          ))}
        </div>

      </Container>

      <GlobalModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

    </Section>
  );
};

export default GlobalPresence;