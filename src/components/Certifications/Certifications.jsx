import { useState } from "react";

import Section from "../UI/Section/Section";
import Container from "../UI/Container/Container";
import SectionHeader from "../UI/Section/SectionHeader/SectionHeader";

import certificateData from "./certificateData";
import CertificateCard from "./CertificateCard";
import CertificateModal from "./CertificateModal";

const Certifications = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <Section background="light" className="relative overflow-hidden">

      {/* Background Glow */}

      <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-green-100/40 blur-3xl"></div>

      <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-lime-100/40 blur-3xl"></div>

      <Container>

        <SectionHeader
          badge="Certifications"
          title="Certified Quality You Can Trust"
          description="Our manufacturing process follows internationally recognized food safety, hygiene and quality standards. Every product is carefully inspected to ensure premium quality for domestic and global markets."
        />

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {certificateData.map((item, index) => (
            <CertificateCard
              key={item.id}
              item={item}
              index={index}
              onLearnMore={() => setSelectedCertificate(item)}
            />
          ))}

        </div>

      </Container>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />

    </Section>
  );
};

export default Certifications;