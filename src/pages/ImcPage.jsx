import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import Insights from "../components/Insights";
import Coursework from "../components/Coursework";
import CustomSectionList from "../components/common/CustomSectionList";
import NextLayerBar from "../components/common/NextLayerBar";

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
      <Insights embedded />
      <Coursework embedded />
      <CustomSectionList placement="imc" />
      <NextLayerBar
        prev={{
          path: "/press",
          title: "Press & Circulation",
          subtitle: "55 verified DoD & international media uses"
        }}
        next={{
          path: "/notes",
          title: "Field Notes (Blog)",
          subtitle: "Essays on combat documentation & Fort Bliss PA"
        }}
      />
    </>
  );
};

export default ImcPage;
