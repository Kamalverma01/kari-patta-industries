import Badge from "../Badge/Badge";

const SectionTitle = ({
  badge,
  title,
  description,
}) => {
  return (
    <div className="mb-14 text-center">

      <Badge>{badge}</Badge>

      <h2 className="mt-6 text-5xl font-bold text-gray-900">
        {title}
      </h2>

      <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
        {description}
      </p>

    </div>
  );
};

export default SectionTitle;