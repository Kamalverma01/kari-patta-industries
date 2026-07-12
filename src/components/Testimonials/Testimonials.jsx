import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import testimonialData from "./testimonialData";
import TestimonialCard from "./TestimonialCard";
import TestimonialModal from "./TestimonialModal";

const Testimonials = () => {
  const [selectedTestimonial, setSelectedTestimonial] =
    useState(null);

  const [activeSlide, setActiveSlide] = useState(0);

  const [cardsPerSlide, setCardsPerSlide] = useState(3);

  /* Responsive Cards */

  useEffect(() => {
    const updateCards = () => {
      if (window.innerWidth < 768) {
        setCardsPerSlide(1);
      } else if (window.innerWidth < 1280) {
        setCardsPerSlide(2);
      } else {
        setCardsPerSlide(3);
      }
    };

    updateCards();

    window.addEventListener("resize", updateCards);

    return () =>
      window.removeEventListener("resize", updateCards);
  }, []);

  /* Total Slides */

  const totalSlides = Math.ceil(
    testimonialData.length / cardsPerSlide
  );

  /* Auto Slide */

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) =>
        prev === totalSlides - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(timer);
  }, [totalSlides]);

  /* Visible Cards */

  const visibleTestimonials = useMemo(() => {
    const start = activeSlide * cardsPerSlide;

    return testimonialData.slice(
      start,
      start + cardsPerSlide
    );
  }, [activeSlide, cardsPerSlide]);

  /* Navigation */

  const nextSlide = () => {
    setActiveSlide((prev) =>
      prev === totalSlides - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setActiveSlide((prev) =>
      prev === 0 ? totalSlides - 1 : prev - 1
    );
  };

  return (
    <Section
      background="light"
      className="relative overflow-hidden py-24"
    >
      {/* Background Glow */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-green-100/40 blur-3xl" />

      <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-lime-100/40 blur-3xl" />

      <Container>

        <SectionHeader
          badge="Testimonials"
          title="What Our Clients Say"
          description="Our clients across the world trust us for premium quality, reliable exports and long-term business relationships built on consistency and excellence."
        />

        {/* Slider */}

        <div className="relative mt-12 xl:px-10">

          {/* Left Button */}

          <button
            onClick={prevSlide}
            className="
            absolute
            left-0
            top-1/2
            z-20
            hidden
            -translate-y-1/2
            rounded-full
            bg-white
            p-4
            shadow-xl
            transition-all
            duration-300
            hover:bg-green-600
            hover:text-white
            xl:flex
            "
          >
            <FaChevronLeft />
          </button>

          {/* Right Button */}

          <button
            onClick={nextSlide}
            className="
            absolute
            right-0
            top-1/2
            z-20
            hidden
            -translate-y-1/2
            rounded-full
            bg-white
            p-4
            shadow-xl
            transition-all
            duration-300
            hover:bg-green-600
            hover:text-white
            xl:flex
            "
          >
            <FaChevronRight />
          </button>

          <AnimatePresence mode="wait">

            <motion.div
              key={activeSlide}
              initial={{
                opacity: 0,
                x: 60,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -60,
              }}
              transition={{
                duration: 0.45,
              }}
              className="
              grid
              gap-4
              md:grid-cols-2
              xl:grid-cols-3
              "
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

        </div>

        {/* Dots */}

        <div className="mt-12 flex justify-center gap-3">

          {Array.from({
            length: totalSlides,
          }).map((_, index) => (

            <button
              key={index}
              onClick={() => setActiveSlide(index)}
              className={`
              transition-all
              duration-300
              ${
                activeSlide === index
                  ? "h-3 w-10 rounded-full bg-green-700"
                  : "h-3 w-3 rounded-full bg-green-300 hover:bg-green-500"
              }
              `}
            />

          ))}

        </div>

      </Container>

      {/* Modal */}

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
            