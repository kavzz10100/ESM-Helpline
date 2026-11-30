import { featuredStates, indianStatesAndUTs } from "@/lib/statesData";
import { tamilNaduWelfareDirectory } from "@/lib/tamilNaduWelfareData";
import type { StateWelfareDirectory } from "@/lib/stateWelfareDirectory";

const slugify = (value: string) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const centralSchemes = tamilNaduWelfareDirectory.schemes.filter(
  (scheme) => scheme.level === "Central"
);
const centralSources = Object.fromEntries(
  Object.entries(tamilNaduWelfareDirectory.officialSources).filter(([key]) =>
    ["echsDirectory", "csdOfficialSite", "csdNominatedUrcPdf", "centralKsbSchemes", "pibRevisedKsbGrantAnnouncement"].includes(key)
  )
);

const otherStatesAndUTs = indianStatesAndUTs.filter(
  (name) => slugify(name) !== tamilNaduWelfareDirectory.stateSlug
);

const directories: StateWelfareDirectory[] = otherStatesAndUTs.map((name) => {
  const state = featuredStates.find((item) => item.name === name);
  const officialStateScheme = state?.schemes.find(
    (scheme) => scheme.scope === "State" && scheme.href.startsWith("https://")
  );
  const stateUrl = officialStateScheme?.href;

  return {
    state: name,
    stateSlug: slugify(name),
    districts: [],
    districtOfficeDetails: [],
    echsFacilities: [],
    echsStationHeadquarters: [],
    canteens: [],
    schemes: centralSchemes,
    officialSources: {
      ...(stateUrl ? { stateExServicemenWelfare: stateUrl } : {}),
      officialDistrictList: "https://lgdirectory.gov.in/globalviewdistrictforcitizen.do",
      ...centralSources,
    },
    lastReviewed: "Not yet reviewed",
    disclaimer:
      "Nationwide directory framework. No district contacts, ECHS records, canteen locations, or state-scheme details are claimed here until verified against official sources.",
    districtCoverageNote:
      "District list and district-wise welfare office details have not yet been compiled from official sources for this state or union territory.",
    echsCoverageNote:
      "ECHS facility data for this state or union territory has not yet been compiled from the official ECHS directory.",
    canteenCoverageNote:
      "CSD URC data for this state or union territory has not yet been compiled from a current official source.",
  };
});

export const otherStateWelfareDirectories = directories;

export function getOtherStateWelfareDirectory(
  stateSlug: string
): StateWelfareDirectory | undefined {
  return otherStateWelfareDirectories.find(
    (directory) => directory.stateSlug === stateSlug
  );
}
