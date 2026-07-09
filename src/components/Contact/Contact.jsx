import { motion } from "framer-motion";

import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <Section
      id="contact"
      background="light"
      className="relative overflow-hidden"
    >
      {/* Background Glow */}

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-green-200 blur-[150px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-lime-200 blur-[170px]"
      />

      <Container>

        <SectionHeader
          badge="Contact Us"
          title="Let's Start Your Business Journey"
          description="Whether you need premium curry leaf products, export solutions or custom manufacturing, our team is always ready to assist you."
        />

        <div className="relative z-10 grid gap-14 lg:grid-cols-2 lg:items-start">

          {/* Left Side */}

          <ContactInfo />

          {/* Right Side */}

          <ContactForm />

        </div>

      </Container>
    </Section>
  );
};

export default Contact;