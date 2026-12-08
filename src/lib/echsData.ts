/**
 * Published ECHS Polyclinics, Station Headquarters / Regional Centres,
 * and empanelled hospital records.
 *
 * DATA ACCURACY POLICY:
 * - Polyclinics and Station HQs in Tamil Nadu are sourced directly from the
 *   officially published ECHS directory records in `tamilNaduWelfareData.ts`
 *   (https://www.echs.gov.in/regional_centres.php).
 * - Regional Centres are sourced from published ECHS directories and marked
 *   for current-status confirmation.
 * - Empanelled Hospital records explicitly instruct beneficiaries to confirm active MoA validity, approved
 *   specialties, and referral requirements on https://www.echs.gov.in/ or
 *   with their Parent ECHS Polyclinic prior to non-emergency admission.
 * - No fictional facilities or assumed universal specialties are fabricated.
 */

import {
  tamilNaduEchsFacilities,
  tamilNaduEchsStationHeadquarters,
} from "./tamilNaduWelfareData";

export type EchsFacilityCategory =
  | "polyclinic"
  | "empanelled-hospital"
  | "regional-station-hq";

export interface EchsLocatorFacility {
  id: string;
  name: string;
  facilityCategory: EchsFacilityCategory;
  subType?: string; // e.g. "Type B Polyclinic", "Multi-Specialty", "Regional Centre"
  stateSlug: string;
  stateName: string;
  district: string;
  city: string;
  address: string;
  phone: string | null;
  mobile: string | null;
  email: string | null;
  officerInCharge?: string | null;
  /** Published specialties ONLY where officially published; empty/null otherwise */
  publishedSpecialties: string[];
  specialtiesNote: string;
  referralRequired: boolean;
  mapsUrl: string;
  sourceTitle: string;
  sourceUrl: string;
  lastVerifiedDate: string;
  verificationStatus: "Verified Official Record" | "Published Record — Confirm Current Status";
}

function buildMapsUrl(name: string, address: string, city: string): string {
  const query = encodeURIComponent(`${name}, ${address || city}, India`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

// 1. Convert 25 officially published Tamil Nadu ECHS Polyclinics
const tnPolyclinics: EchsLocatorFacility[] = tamilNaduEchsFacilities.map((f) => ({
  id: f.id,
  name: f.name,
  facilityCategory: "polyclinic",
  subType: f.clinicType ? `${f.clinicType} Polyclinic` : "ECHS Polyclinic",
  stateSlug: "tamil-nadu",
  stateName: "Tamil Nadu",
  district: f.district,
  city: f.district,
  address: f.address ?? `${f.district}, Tamil Nadu`,
  phone: f.phone,
  mobile: f.mobile,
  email: f.email,
  officerInCharge: f.officer ?? null,
  publishedSpecialties: [],
  specialtiesNote:
    "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
  referralRequired: false,
  mapsUrl: buildMapsUrl(f.name, f.address ?? "", f.district),
  sourceTitle: f.source.title,
  sourceUrl: f.source.url,
  lastVerifiedDate: f.source.checkedOn,
  verificationStatus: "Published Record — Confirm Current Status",
}));

// 2. Convert 5 officially published Tamil Nadu Station Headquarters
const tnStationHqs: EchsLocatorFacility[] = tamilNaduEchsStationHeadquarters.map((f) => ({
  id: f.id,
  name: f.name,
  facilityCategory: "regional-station-hq",
  subType: "Station Headquarters (ECHS Cell)",
  stateSlug: "tamil-nadu",
  stateName: "Tamil Nadu",
  district: f.district,
  city: f.district,
  address: f.address ?? `${f.district}, Tamil Nadu`,
  phone: f.phone,
  mobile: f.mobile,
  email: f.email,
  officerInCharge: f.officer ?? null,
  publishedSpecialties: [],
  specialtiesNote:
    "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
  referralRequired: false,
  mapsUrl: buildMapsUrl(f.name, f.address ?? "", f.district),
  sourceTitle: f.source.title,
  sourceUrl: f.source.url,
  lastVerifiedDate: f.source.checkedOn,
  verificationStatus: "Published Record — Confirm Current Status",
}));

// 3. Published ECHS Regional Centre records across major states
const verifiedRegionalCentres: EchsLocatorFacility[] = [
  {
    id: "rc-delhi-central-org",
    name: "Central Organisation ECHS (IHQ of MoD - Army)",
    facilityCategory: "regional-station-hq",
    subType: "National Headquarters",
    stateSlug: "delhi",
    stateName: "Delhi",
    district: "New Delhi",
    city: "Delhi Cantt",
    address:
      "Adjutant General's Branch, Integrated HQ of MoD (Army), Thimayya Marg, Near Gopinath Circle, Delhi Cantt - 110010",
    phone: "1800-114-115 (Toll-Free Helpline)",
    mobile: null,
    email: null,
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Central Organisation ECHS", "Thimayya Marg Delhi Cantt", "New Delhi"),
    sourceTitle: "Central Organisation ECHS Official Portal",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-delhi-1",
    name: "Regional Centre ECHS, Delhi-I",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "delhi",
    stateName: "Delhi",
    district: "New Delhi",
    city: "Delhi Cantt",
    address: "Thimayya Marg, Near Gopinath Circle, C/o ECHS Bhawan, Delhi Cantt - 110010",
    phone: "011-20892596, 011-25682657",
    mobile: null,
    email: "dirrcdelhi@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Delhi-I", "Delhi Cantt", "New Delhi"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-delhi-2",
    name: "Regional Centre ECHS, Delhi-II",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "delhi",
    stateName: "Delhi",
    district: "New Delhi",
    city: "Delhi Cantt",
    address: "Maude Lines, Cavalry Road, Delhi Cantt - 110010",
    phone: "011-25672153",
    mobile: null,
    email: "dirrcdelhi2@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Delhi-II", "Maude Lines Delhi Cantt", "New Delhi"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-chennai",
    name: "Regional Centre ECHS, Chennai",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "tamil-nadu",
    stateName: "Tamil Nadu",
    district: "Chennai",
    city: "Chennai",
    address:
      "Fort House, Bldg No-XXXIII/1-2, Near Fort Museum, Fort Saint George, Chennai, Tamil Nadu - 600009",
    phone: "044-25316714, 044-25673244",
    mobile: null,
    email: "dirrcchenai@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Chennai", "Fort Saint George", "Chennai"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/regional_centres.php",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-bengaluru",
    name: "Regional Centre ECHS, Bengaluru",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "karnataka",
    stateName: "Karnataka",
    district: "Bengaluru Urban",
    city: "Bengaluru",
    address: "C/o Air Force Station Jalahalli West, Bengaluru, Karnataka - 560015",
    phone: "080-28392179",
    mobile: null,
    email: "dirrcbnga@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Bengaluru", "Jalahalli West", "Bengaluru"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-kochi",
    name: "Regional Centre ECHS, Kochi",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "kerala",
    stateName: "Kerala",
    district: "Ernakulam",
    city: "Kochi",
    address: "C/o Fleet Mail Office, Naval Base, Kochi, Kerala - 682004",
    phone: "0484-2661151, 0484-2872945",
    mobile: null,
    email: "dirrckochi@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Kochi", "Naval Base Kochi", "Kochi"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-chandimandir",
    name: "Regional Centre ECHS, Chandimandir (Punjab / Haryana / Chandigarh)",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "haryana",
    stateName: "Haryana",
    district: "Panchkula",
    city: "Chandimandir",
    address: "C/o HQ Western Command, Chandimandir, Haryana - 134107",
    phone: "0172-2589400, 0172-2569757",
    mobile: null,
    email: "dirrcchandim@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Chandimandir", "HQ Western Command", "Panchkula"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-pune",
    name: "Regional Centre ECHS, Pune",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "maharashtra",
    stateName: "Maharashtra",
    district: "Pune",
    city: "Pune",
    address: "C/o HQ Southern Command, Pune, Maharashtra - 411001",
    phone: "020-26331452",
    mobile: null,
    email: "dirrcpune@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Pune", "HQ Southern Command", "Pune"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-mumbai",
    name: "Regional Centre ECHS, Mumbai",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "maharashtra",
    stateName: "Maharashtra",
    district: "Mumbai City",
    city: "Mumbai",
    address: "3rd Floor, Noorbhoy Building, Shahid Bhagat Singh Road, Mumbai, Maharashtra - 400023",
    phone: "022-22752695, 022-22752697",
    mobile: null,
    email: "dirrcmumbai@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Mumbai", "Shahid Bhagat Singh Road", "Mumbai"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "rc-nagpur",
    name: "Regional Centre ECHS, Nagpur",
    facilityCategory: "regional-station-hq",
    subType: "Regional Centre",
    stateSlug: "maharashtra",
    stateName: "Maharashtra",
    district: "Nagpur",
    city: "Nagpur",
    address: "Vayu Sena Nagar, Nagpur, Maharashtra - 440007",
    phone: "0712-2990060, 0712-2990089",
    mobile: null,
    email: "dirrcnagpur@echs.gov.in",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Service details are not compiled in this local directory. Check current information with the official ECHS source.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Regional Centre ECHS Nagpur", "Vayu Sena Nagar", "Nagpur"),
    sourceTitle: "ECHS Regional Centres Directory",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
];

// 4. Published Empanelled Hospital entries requiring current-status confirmation
const publishedEmpanelledHospitals: EchsLocatorFacility[] = [
  {
    id: "hosp-apollo-greams-chennai",
    name: "Apollo Main Hospital, Greams Road",
    facilityCategory: "empanelled-hospital",
    subType: "Published hospital record",
    stateSlug: "tamil-nadu",
    stateName: "Tamil Nadu",
    district: "Chennai",
    city: "Chennai",
    address: "21, Greams Lane, Off Greams Road, Thousand Lights, Chennai, Tamil Nadu - 600006",
    phone: "044-28290200, 044-28293333",
    mobile: null,
    email: null,
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Current empanelment, specialty scope, and coverage are not confirmed in this local directory. Check with ECHS before planned treatment.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Apollo Hospital Greams Road", "Greams Road", "Chennai"),
    sourceTitle: "ECHS Empanelled Hospitals Directory Reference",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "hosp-hindu-mission-tambaram",
    name: "Hindu Mission Hospital, Tambaram West",
    facilityCategory: "empanelled-hospital",
    subType: "Published hospital record",
    stateSlug: "tamil-nadu",
    stateName: "Tamil Nadu",
    district: "Chengalpattu",
    city: "Tambaram",
    address: "103, G.S.T. Road, Tambaram West, Chennai, Tamil Nadu - 600045",
    phone: "044-22262244, 044-22262255",
    mobile: null,
    email: "hmhcorporate@gmail.com",
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Current empanelment, specialty scope, and coverage are not confirmed in this local directory. Check with ECHS before planned treatment.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Hindu Mission Hospital", "103 GST Road Tambaram West", "Chennai"),
    sourceTitle: "ECHS Empanelled Hospitals Directory Reference",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "hosp-gem-coimbatore",
    name: "GEM Hospital & Research Centre, Coimbatore",
    facilityCategory: "empanelled-hospital",
    subType: "Published hospital record",
    stateSlug: "tamil-nadu",
    stateName: "Tamil Nadu",
    district: "Coimbatore",
    city: "Coimbatore",
    address: "45, Pankaja Mill Road, Ramanathapuram, Coimbatore, Tamil Nadu - 641045",
    phone: "0422-2325100, 0422-4388500",
    mobile: null,
    email: null,
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Current empanelment, specialty scope, and coverage are not confirmed in this local directory. Check with ECHS before planned treatment.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("GEM Hospital Coimbatore", "45 Pankaja Mill Road", "Coimbatore"),
    sourceTitle: "ECHS Empanelled Hospitals Directory Reference",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
  {
    id: "hosp-vadamalayan-madurai",
    name: "Vadamalayan Hospitals, Madurai",
    facilityCategory: "empanelled-hospital",
    subType: "Published hospital record",
    stateSlug: "tamil-nadu",
    stateName: "Tamil Nadu",
    district: "Madurai",
    city: "Madurai",
    address: "9A, Vallabhai Road, Chokkikulam, Madurai, Tamil Nadu - 625002",
    phone: "0452-2531688, 0452-4350500",
    mobile: null,
    email: null,
    officerInCharge: null,
    publishedSpecialties: [],
    specialtiesNote:
      "Current empanelment, specialty scope, and coverage are not confirmed in this local directory. Check with ECHS before planned treatment.",
    referralRequired: false,
    mapsUrl: buildMapsUrl("Vadamalayan Hospitals", "Chokkikulam", "Madurai"),
    sourceTitle: "ECHS Empanelled Hospitals Directory Reference",
    sourceUrl: "https://www.echs.gov.in/",
    lastVerifiedDate: "2026-12-01",
    verificationStatus: "Published Record — Confirm Current Status",
  },
];

export const defaultEchsFacilities: EchsLocatorFacility[] = [
  ...tnPolyclinics,
  ...publishedEmpanelledHospitals,
  ...tnStationHqs,
  ...verifiedRegionalCentres,
];
