import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import clientData from "./clientData";
import ClientCard from "./ClientCard";


const Clients = () => {

  const firstRow = clientData.slice(0,4);
  const secondRow = clientData.slice(4,8);

  const row1 = [
    ...firstRow,
    ...firstRow,
    ...firstRow,
    ...firstRow,
  ];

  const row2 = [
    ...secondRow,
    ...secondRow,
    ...secondRow,
    ...secondRow,
  ];


  return (

    <Section
      background="light"
      className="relative py-20"
    >


      {/* Heading */}

      <Container>

        <SectionHeader
          badge="Our Clients"
          title="Certified Quality You Can Trust"
          description="Trusted by global partners who believe in our premium quality, reliability and international export standards."
        />

      </Container>



      {/* Row 1 - Right To Left */}

      <div
        className="
        mt-10
        w-full
        overflow-hidden
        px-18
        "
      >

        <div
          className="
          client-track-left
          flex
          w-max
          gap-6
          "
        >

          {row1.map((client,index)=>(

            <ClientCard
              key={index}
              client={client}
            />

          ))}

        </div>

      </div>




      {/* Row 2 - Left To Right */}

      <div
        className="
        mt-8
        w-full
        overflow-hidden
        px-18
        "
      >

        <div
          className="
          client-track-right
          flex
          w-max
          gap-6
          "
        >

          {row2.map((client,index)=>(

            <ClientCard
              key={index}
              client={client}
            />

          ))}

        </div>

      </div>



    </Section>

  );

};


export default Clients;