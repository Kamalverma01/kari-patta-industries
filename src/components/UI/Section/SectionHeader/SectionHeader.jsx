import Badge from "../../../../Badge/Badge";

const SectionHeader = ({
  badge,
  title,
  description,
  align = "center",
}) => {
  return (
    <div
      className={`mb-16 w-full ${
        align === "left" ? "text-left" : "text-center"
      }`}
    >
      <Badge>{badge}</Badge>

      <h2 className="mt-5 text-4xl font-extrabold leading-tight text-gray-900 md:text-5xl">
        {title}
      </h2>

      <p
        className={`mt-5 max-w-3xl text-lg leading-8 text-gray-600 ${
          align === "left" ? "" : "mx-auto"
        }`}
      >
        {description}
      </p>
    </div>
  );
};

export default SectionHeader;