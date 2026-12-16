import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import PortfolioGallery from "../components/PortfolioGallery";
import Capabilities from "../components/Capabilities";
import CustomSectionList from "../components/common/CustomSectionList";
import NextLayerBar from "../components/common/NextLayerBar";

const WorkPage = () => {
  const { work, capabilities } = useContent();

  return (
    <>
      <PageBanner
        eyebrow="Layer 01 / Operational Archive"
        title="Visual"
        accent="archive."
        lead="DVIDS-released combat camera photography, video, graphics, and news — paired with end-to-end public affairs and multimedia production capabilities."
        meta={`${(work?.projects || []).length} FRAMES · ${(capabilities?.items || []).length} SERVICES`}
      />
      <PortfolioGallery embedded />
      <Capabilities alwaysOpen />
      <CustomSectionList placement="work" />
      <NextLayerBar
        prev={{
          path: "/",
          title: "Overview",
          subtitle: "Return to featured highlights & MOS lineage"
        }}
        next={{
          path: "/stories",
          title: "Stories & Off-Duty",
          subtitle: "LA Chargers 2021, Pershing Hill & 7 Field Essays"
        }}
      />
    </>
  );
};

export default WorkPage;
