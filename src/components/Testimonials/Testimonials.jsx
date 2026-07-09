import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import testimonialData from "./testimonialData";
import TestimonialCard from "./TestimonialCard";
import TestimonialModal from "./TestimonialModal";

const Testimonials = () => {
  const [selectedTestimonial, setSelectedTestimonial] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const cardsPerSlide = 3;

  const totalSlides = Math.ceil(
    testimonialData.length / cardsPerSlide
  );

  const visibleTestimonials = useMemo(() => {
    const start = activeSlide * cardsPerSlide;

    return testimonialData.slice(
      start,
      start + cardsPerSlide
    );
  }, [activeSlide]);

  return (
    <Section
      background="light"
      className="relative overflow-hidden"
    >
      {/* Background */}

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-green-100/40 blur-3xl"></div>

      <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-lime-100/40 blur-3xl"></div>

      <Container>
        <SectionHeader
          badge="Testimonials"
          title="What Our Clients Say"
          description="We are proud to serve customers around the world with premium quality products, reliable export services and long-term business relationships."
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{
              opacity: 0,
              x: 30,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            exit={{
              opacity: 0,
              x: -30,
            }}
            transition={{
              duration: 0.4,
            }}
            className="grid gap-8 md:grid-cols-2 xl:grid-cols-3"
          >
            {visibleTestimonials.map((item, index) => (
              <TestimonialCard
                key={item.id}
                item={item}
                index={index}
                onReadMore={() =>
                  setSelectedTestimonial(item)
                }
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Dots */}

        <div className="mt-10 flex justify-center gap-3">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`transition-all duration-300 ${
                activeSlide === index
                  ? "h-3 w-10 rounded-full bg-green-700"
                  : "h-3 w-3 rounded-full bg-green-300"
              }`}
            />
          ))}
        </div>
      </Container>

      <TestimonialModal
        testimonial={selectedTestimonial}
        onClose={() =>
          setSelectedTestimonial(null)
        }
      />
    </Section>
  );
};

export default Testimonials;