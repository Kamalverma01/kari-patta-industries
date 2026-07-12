import AboutFeatures from "./AboutFeatures";

const AboutContent = () => {
  return (
    <div className="w-full lg:w-1/2 lg:pt-5">

      {/* Badge */}
      <span className="rounded-full bg-green-100 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-green-700">
        About Us
      </span>


      {/* Heading */}
      <h2 className="mt-3 text-3xl font-extrabold leading-tight text-gray-900 lg:text-4xl">
        India's Trusted Curry Leaves Manufacturer
      </h2>


      {/* Description */}
      <p className="mt-3 text-sm leading-6 text-gray-600">
        We produce premium quality curry leaves using modern
        processing technology while preserving freshness,
        aroma and natural nutrients. We serve customers across
        India and international markets.
      </p>


      {/* Features */}
      <AboutFeatures />

    </div>
  );
};

export default AboutContent;