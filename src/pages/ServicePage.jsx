import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import FieldMap from "../components/FieldMap";
import Experience from "../components/Experience";
import CustomSectionList from "../components/common/CustomSectionList";
import NextLayerBar from "../components/common/NextLayerBar";

const ServicePage = () => {
  const { experience, map, site } = useContent();

  return (
    <>
      <PageBanner
        eyebrow="Layer 03 / Operational Footprint"
        title="Service &"
        accent="deployments."
        lead={`Thirteen years across Military Police, Combat Camera, and Public Affairs — currently serving at ${site.location}.`}
        meta={`${(map?.waypoints || []).length} WAYPOINTS · ${(experience?.entries || []).length} POSTINGS`}
      />
      <FieldMap />
      <Experience alwaysOpen />
      <CustomSectionList placement="service" />
      <NextLayerBar
        prev={{
          path: "/stories",
          title: "Stories & Off-Duty",
          subtitle: "Field essays, LA Chargers 2021 & Creating Smiles"
        }}
        next={{
          path: "/press",
          title: "Press & Circulation",
          subtitle: "55 verified DoD & international media uses"
        }}
      />
    </>
  );
};

export default ServicePage;
