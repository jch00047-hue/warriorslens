import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import Insights from "../components/Insights";
import Coursework from "../components/Coursework";
import CustomSectionList from "../components/common/CustomSectionList";

const ImcPage = () => {
  const { insights, coursework } = useContent();

  return (
    <>
      <PageBanner
        eyebrow="Layer 05 / West Virginia University"
        title="IMC strategy &"
        accent="coursework."
        lead="Applied Integrated Marketing Communications strategy, branded narrative, and social media deliverables from WVU's accelerated B.S.+M.S. (4+1) program."
        meta={`${(insights?.campaigns || []).length} CAMPAIGNS · ${(coursework?.items || []).length} DELIVERABLES`}
      />
      <Insights />
      <Coursework />
      <CustomSectionList placement="imc" />
    </>
  );
};

export default ImcPage;
