import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import Press from "../components/Press";
import CustomSectionList from "../components/common/CustomSectionList";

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
      <Press />
      <CustomSectionList placement="press" />
    </>
  );
};

export default PressPage;
