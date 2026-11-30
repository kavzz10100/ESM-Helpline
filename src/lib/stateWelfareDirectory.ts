export type VerificationStatus =
  | "officially-published"
  | "needs-confirmation"
  | "historical-list-confirm-current"
  | "central-scheme";

export interface SourceRecord {
  title: string;
  url: string;
  publisher: string;
  checkedOn: string;
  note?: string;
}

export interface DistrictOffice {
  district: string;
  slug: string;
  officeDesignation: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  officialDistrictPage: string | null;
  source: SourceRecord[];
  status: VerificationStatus;
  verificationNote: string;
}

export interface EchFacility {
  id: string;
  name: string;
  facilityType: "Polyclinic" | "Station Headquarters";
  district: string;
  clinicType?: string;
  officer?: string;
  phone: string | null;
  mobile: string | null;
  email: string | null;
  address: string | null;
  source: SourceRecord;
  status: VerificationStatus;
}

export interface CanteenRecord {
  id: string;
  station: string;
  unitRunCanteens: string[];
  district: string;
  address: string | null;
  phone: string | null;
  mapsSearchUrl: string;
  source: SourceRecord;
  status: VerificationStatus;
  verificationNote: string;
}

export interface WelfareScheme {
  id: string;
  name: string;
  level: "State" | "Central";
  summary: string;
  eligibilitySummary: string;
  amount: string | null;
  applicationRoute: string;
  officialUrl: string;
  source: SourceRecord;
  status: VerificationStatus;
  note: string;
}

export interface StateWelfareDirectory {
  state: string;
  stateSlug: string;
  districts: DistrictOffice[];
  districtOfficeDetails: DistrictOffice[];
  echsFacilities: EchFacility[];
  echsStationHeadquarters: EchFacility[];
  canteens: CanteenRecord[];
  schemes: WelfareScheme[];
  officialSources: Record<string, string>;
  lastReviewed: string;
  disclaimer: string;
  districtCoverageNote?: string;
  echsCoverageNote?: string;
  canteenCoverageNote?: string;
}
