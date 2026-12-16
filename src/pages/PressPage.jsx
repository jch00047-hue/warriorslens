import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import Press from "../components/Press";
import CustomSectionList from "../components/common/CustomSectionList";
import NextLayerBar from "../components/common/NextLayerBar";

const PressPage = () => {
  const { press } = useContent();

  return (
    <>
      <PageBanner
        eyebrow="Layer 04 / External Circulation"
        title="Press &"
        accent="publications."
        lead={press?.subtitle}
        meta={`${(press?.items || []).length} VERIFIED USES`}
      />
      <Press embedded />
      <CustomSectionList placement="press" />
      <NextLayerBar
        prev={{
          path: "/service",
          title: "Service & Field Map",
          subtitle: "Assignments & interactive theater footprint"
        }}
        next={{
          path: "/imc",
          title: "WVU IMC & Coursework",
          subtitle: "Strategy campaigns & graduate deliverables"
        }}
      />
    </>
  );
};

export default PressPage;
