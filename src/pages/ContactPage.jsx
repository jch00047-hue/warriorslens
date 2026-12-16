import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import Contact from "../components/Contact";

const ContactPage = () => {
  const { site } = useContent();

  return (
    <>
      <PageBanner
        eyebrow="Request Visual Support"
        title="Start a"
        accent="mission brief."
        lead={`Direct inquiries for unit features, command portraits, training coverage, or editorial documentary engagements. Current posting: ${site.location}.`}
        meta="24H RESPONSE"
      />
      <Contact />
    </>
  );
};

export default ContactPage;
