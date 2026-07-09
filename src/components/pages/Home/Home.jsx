import Navbar from "../../Navbar/Navbar";
import Hero from "../../Hero/Hero";
import Trusted from "../../Trusted/Trusted";
import About from "../../About/About";
import Products from "../../Products/Products";
import Manufacturing from "../../Manufacturing/Manufacturing";
import WhyChooseUs from "../../WhyChooseUs/WhyChooseUs";
import Quality from "../../Quality/Quality";
import GlobalPresence from "../../GlobalPresence/GlobalPresence";
import Certifications from "../../Certifications/Certifications";
import Testimonials from "../../Testimonials/Testimonials";
import FAQ from "../../FAQ/FAQ";
import CTA from "../../CTA/CTA";
import Contact from "../../Contact/Contact";
import Footer from "../../Footer/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <section id="home">
        <Hero />
      </section>

      <section id="trusted">
        <Trusted />
      </section>

      <section id="about">
        <About />
      </section>

      <section id="products">
        <Products />
      </section>

      <section id="manufacturing">
        <Manufacturing />
      </section>

      <section id="why-choose-us">
        <WhyChooseUs />
      </section>

      <section id="quality">
        <Quality />
      </section>

      <section id="global">
        <GlobalPresence />
      </section>

      <section id="certifications">
        <Certifications />
      </section>

      <section id="testimonials">
        <Testimonials />
      </section>

      <section id="faq">
        <FAQ />
      </section>

      <section id="cta">
        <CTA />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <footer id="footer">
        <Footer />
      </footer>
    </>
  );
};

export default Home;