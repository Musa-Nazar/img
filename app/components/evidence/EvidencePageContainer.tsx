"use client";
import { EvidenceMockData } from "@/data/mock_data";
import React, { useEffect, useState } from "react";
import EvidenceHero from "./EvidenceHero";
import EvidenceFilter from "./EvidenceFilter";
import EvidenceCollection from "./EvidenceCollection";
import { EvidenceCardType } from "@/lib/types";
import EvidenceCard from "./EvidenceCard";

// FILTER TYPES
export type FilterCategory = "all" | "reason" | "steps" | "forecast";

const EvidencePageContainer = () => {
  // DATA
  const [EvidenceList, setEvidenceList] = useState<EvidenceCardType[]>([
    ...EvidenceMockData,
  ]);

  // FILTER STATE
  const [filterCategory, setFilterCategory] = useState<FilterCategory>("all");
  const [searchValue, setSearchValue] = useState<string>("");

  // FILTER HANDLER
  const filterHandler = (filter: FilterCategory) => {
    setFilterCategory(filter);
    if (filter === "all") return setEvidenceList([...EvidenceMockData]);
    setEvidenceList(
      EvidenceMockData.filter((evidence) => evidence.category === filter),
    );
  };

  // SEARCH HANDLER
  const searchHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setSearchValue(value);
    const filteredEvidenceMockData =
      filterCategory === "all"
        ? [...EvidenceMockData]
        : EvidenceMockData.filter(
            (evidence) => evidence.category === filterCategory,
          );
    setEvidenceList(
      filteredEvidenceMockData.filter(
        (evidence) =>
          evidence.caption.includes(value) || evidence.topic.includes(value),
      ),
    );
  };

  // NO OF EACH CATEGORY
  const totalNoOfEvidence: number = EvidenceMockData.length;
  const totalNoOfReasonEvidence: number = EvidenceMockData.filter(
    (evidence) => evidence.category === "reason",
  ).length;
  const totalNoOfStepsEvidence: number = EvidenceMockData.filter(
    (evidence) => evidence.category === "steps",
  ).length;
  const totalNoOfForecastEvidence: number = EvidenceMockData.filter(
    (evidence) => evidence.category === "forecast",
  ).length;

  const xml: React.ReactNode = (
    <>
      <EvidenceHero />
      <EvidenceFilter
        filterHandler={filterHandler}
        filter={filterCategory}
        searchHandler={searchHandler}
        searchValue={searchValue}
        totalEvidence={totalNoOfEvidence}
        totalReasonEvidence={totalNoOfReasonEvidence}
        totalStepsEvidence={totalNoOfStepsEvidence}
        totalForecastEvidence={totalNoOfForecastEvidence}
      />
      <EvidenceCollection items={EvidenceList} />
    </>
  );
  return xml;
};

export default EvidencePageContainer;
