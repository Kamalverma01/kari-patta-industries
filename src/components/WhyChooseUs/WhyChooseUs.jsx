import whyChooseData from "./whyChooseData";
import WhyChooseCard from "./WhyChooseCard";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";
import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";

const WhyChooseUs = () => {
  const carouselItems = [...whyChooseData, ...whyChooseData];

  return (
    <Section background="light">

      <Container>

        <SectionHeader
          badge="Why Choose Us"
          title="Why Businesses Trust Kari Patta Industries"
          description="We combine modern manufacturing technology with strict quality control to deliver premium curry leaf products that meet international export standards."
        />

        <div className="mx-auto max-w-[65.5rem] overflow-hidden">
          <div className="auto-scroll-track flex w-max gap-5">
            {carouselItems.map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="w-[calc(100vw-3rem)] shrink-0 sm:w-[20rem] lg:w-[21rem]"
              >
                <WhyChooseCard
                  item={item}
                  index={index % whyChooseData.length}
                />
              </div>
            ))}
          </div>
        </div>

      </Container>

      {/* Background Decoration */}

      <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-green-200/30 blur-3xl"></div>

      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-lime-200/30 blur-3xl"></div>

    </Section>
  );
};

export default WhyChooseUs;
