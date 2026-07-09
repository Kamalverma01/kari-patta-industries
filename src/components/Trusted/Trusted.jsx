const certifications = [
  {
    title: "ISO 9001",
    subtitle: "Certified",
  },
  {
    title: "FSSAI",
    subtitle: "Approved",
  },
  {
    title: "100% Organic",
    subtitle: "Natural",
  },
  {
    title: "Export",
    subtitle: "Worldwide",
  },
];

const Trusted = () => {
  return (
    <section className="bg-white pt-8 pb-16">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">

          <p className="text-green-700 font-bold uppercase tracking-[4px] text-lg">
            Trusted Worldwide
          </p>

          <h2 className="mt-6 text-4xl font-bold text-gray-900">
            Trusted by Businesses Across the Globe
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Delivering premium quality curry leaves products with
            international standards and trusted manufacturing practices.
          </p>

        </div>


        <div className="mt-14 flex justify-center">
          <div className="grid w-full gap-6 md:grid-cols-2 lg:grid-cols-4">

            {certifications.map((item, index) => (
              <div
                key={index}
                className="
                  rounded-2xl 
                  border 
                  border-gray-200 
                  bg-white 
                  p-8 
                  shadow-sm 
                  text-center
                  transition-all 
                  duration-300 
                  hover:-translate-y-2 
                  hover:shadow-xl
                "
              >
                <h3 className="text-2xl font-bold text-green-700">
                  {item.title}
                </h3>

                <p className="mt-3 text-gray-600 font-medium">
                  {item.subtitle}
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
