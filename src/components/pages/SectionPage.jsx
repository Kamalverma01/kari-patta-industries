import Footer from "../Footer/Footer";

const SectionPage = ({ children }) => {
  return (
    <div className="min-h-screen bg-white">
      <div>{children}</div>
      <Footer />
    </div>
  );
};

export default SectionPage;
