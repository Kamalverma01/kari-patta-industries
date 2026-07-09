import { useState } from "react";

import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import faqData from "./faqData";
import FAQItem from "./FAQItem";

const FAQ = () => {
  const [activeId, setActiveId] = useState(1);

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <Section background="white" className="relative overflow-hidden">
      {/* Background Glow */}

      <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-green-100/40 blur-3xl"></div>

      <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-lime-100/40 blur-3xl"></div>

      <Container>
        <SectionHeader
          badge="Frequently Asked Questions"
          title="Everything You Need to Know"
          description="Find answers to the most common questions about our products, manufacturing process, export services and quality standards."
        />

        <div className="mx-auto max-w-4xl space-y-6">
          {faqData.map((item) => (
            <FAQItem
              key={item.id}
              item={item}
              isOpen={activeId === item.id}
              onClick={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
};

export default FAQ;