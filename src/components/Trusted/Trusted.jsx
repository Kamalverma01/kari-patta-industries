import iso from "../../assets/images/certificates/iso.png";
import fssai from "../../assets/images/certificates/fssai.png";
import organic from "../../assets/images/certificates/organic.png";
import exportLogo from "../../assets/images/certificates/export.png";

const certifications = [
  {
    logo: iso,
    title: "ISO 9001",
    subtitle: "Quality Management",
    description:
      "Certified quality management system ensuring consistent manufacturing excellence.",
  },
  {
    logo: fssai,
    title: "FSSAI Approved",
    subtitle: "Food Safety",
    description:
      "Licensed under Food Safety and Standards Authority of India for safe food processing.",
  },
  {
    logo: organic,
    title: "100% Organic",
    subtitle: "Natural Products",
    description:
      "Processed using fresh and natural curry leaves without harmful chemicals.",
  },
  {
    logo: exportLogo,
    title: "Global Export",
    subtitle: "Worldwide Supply",
    description:
      "Supplying premium-quality products to customers across international markets.",
  },
];

const Trusted = () => {
  const scrollItems = [...certifications, ...certifications];

  return (
    <section className="bg-gradient-to-b from-white to-green-50 py-14 overflow-hidden">
      <div className="max-w-[1500px] mx-auto px-4 lg:px-10">

        {/* Heading */}

        <div className="text-center mb-14">
          <p className="uppercase tracking-[5px] text-green-700 font-semibold">
            Trusted Worldwide
          </p>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900">
            Certified Quality You Can Trust
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-gray-600 leading-8">
            We maintain the highest standards in manufacturing and food safety,
            ensuring every product meets international quality benchmarks and
            customer expectations.
          </p>
        </div>

        {/* Fade */}

       <div className="relative overflow-hidden py-2">

          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 lg:w-28 bg-gradient-to-r from-green-50 to-transparent"></div>

          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 lg:w-28 bg-gradient-to-l from-green-50 to-transparent"></div>

          {/* Slider */}

          <div className="flex w-max animate-certification gap-6 px-6 lg:px-10 hover:[animation-play-state:paused]">

            {scrollItems.map((item, index) => (
              <div
                key={index}
            className="w-[260px] rounded-2xl border border-green-100 bg-white px-5 py-3 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex-shrink-0"
              >
                <div className="flex items-center justify-center h-20 mb-2 overflow-hidden">
  <img
    src={item.logo}
    alt={item.title}
    className="max-h-16 w-auto object-contain"
  />
</div>

               <h3 className="mt-2 text-lg font-bold text-center text-green-700">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-center font-medium text-gray-600">
                  {item.subtitle}
                </p>

               <p className="mt-2 text-sm leading-5 text-center text-gray-500 line-clamp-2">
                  {item.description}
                </p>
              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default Trusted;