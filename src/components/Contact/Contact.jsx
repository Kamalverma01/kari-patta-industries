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
      {/* Left Glow */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
        }}
        className="
        absolute
        -left-56
        top-0
        h-[34rem]
        w-[34rem]
        rounded-full
        bg-green-200/40
        blur-[170px]
        pointer-events-none
        "
      />

      {/* Right Glow */}
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.35, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
        }}
        className="
        absolute
        -right-56
        bottom-0
        h-[36rem]
        w-[36rem]
        rounded-full
        bg-lime-200/40
        blur-[190px]
        pointer-events-none
        "
      />

      {/* Floating Leaf */}
      <motion.img
        src="/images/leaf.png"
        alt=""
        animate={{
          y: [0, -15, 0],
          rotate: [0, 8, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
        }}
        className="
        absolute
        left-10
        top-16
        hidden
        w-28
        lg:block
        opacity-70
        pointer-events-none
        "
      />

      {/* Floating Leaf */}
      <motion.img
        src="/images/leaf.png"
        alt=""
        animate={{
          y: [0, 15, 0],
          rotate: [0, -10, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
        }}
        className="
        absolute
        right-10
        top-20
        hidden
        w-24
        lg:block
        opacity-60
        pointer-events-none
        "
      />

      <Container>
        <SectionHeader
          badge="Contact Us"
          title="Let's Start Your Business Journey"
          description="Whether you need premium curry leaf products, export solutions, private labeling or bulk manufacturing, our team is always ready to assist you with reliable solutions."
        />

        <div
          className="
          relative
          z-10
          mt-16
          grid
          gap-12
          lg:grid-cols-[1fr_1.15fr]
          items-start
          "
        >
          {/* Left */}
          <ContactInfo />

          {/* Right */}
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
};

export default Contact;