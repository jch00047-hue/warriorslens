import React from "react";
import { useContent } from "../data/ContentProvider";
import PageBanner from "../components/common/PageBanner";
import FieldMap from "../components/FieldMap";
import Experience from "../components/Experience";
import CustomSectionList from "../components/common/CustomSectionList";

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
      <Experience defaultOpen />
      <CustomSectionList placement="service" />
    </>
  );
};

export default ServicePage;
