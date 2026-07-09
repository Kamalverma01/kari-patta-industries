import AboutVideo from "./AboutVideo";
import AboutContent from "./AboutContent";

import Section from "../UI/Section/Section";
import SectionBackground from "../UI/SectionBackground/SectionBackground";
import Container from "../UI/Container/Container";

const About = () => {
  return (
    <Section background="light" className="!pt-10 !pb-24">
      <SectionBackground />

      <Container>
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center">
          <AboutVideo />

          <AboutContent />
        </div>
      </Container>
    </Section>
  );
};

export default About;
