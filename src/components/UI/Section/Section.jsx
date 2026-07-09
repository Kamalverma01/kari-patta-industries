const backgrounds = {
  white: "bg-white",
  light: "bg-[#F8FBF6]",
  dark: "bg-[#0F172A]",
  green: "bg-green-700",
};

const Section = ({
  children,
  background = "white",
  className = "",
}) => {
  return (
    <section
      className={`relative overflow-hidden py-24 ${backgrounds[background]} ${className}`}
    >
      {children}
    </section>
  );
};

export default Section;