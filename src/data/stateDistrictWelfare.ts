import { allStatesWelfareData, type StateWelfareRecord } from "@/lib/welfareData";
import { CONTACT } from "@/lib/site";

export interface DistrictWelfareItem {
  id: string;
  slug: string;
  district: string;
  officeDesignation: string;
  address: string | null;
  phone: string | null;
  email: string | null;
  websiteUrl: string | null;
  sourceUrl: string;
  status: "Verified" | "Information not yet verified";
  verificationNote?: string;
}

export interface StateDistrictWelfareEntry {
  slug: string;
  name: string;
  nativeName?: string;
  category: "State" | "Union Territory";
  description: string;
  rsbName: string;
  rsbWebsite: string;
  rsbAddress: string;
  rsbPhone: string | null;
  rsbEmail: string | null;
  districtCount: number;
  schemeCount: number;
  districts: DistrictWelfareItem[];
  fallbackSupport: {
    whatsappNumber: string;
    whatsappDisplay: string;
    whatsappHref: string;
    phoneHref: string;
    phoneDisplay: string;
  };
}

function buildFallbackSupport() {
  const digits = CONTACT.whatsapp.replace(/\D/g, "");
  return {
    whatsappNumber: digits,
    whatsappDisplay: CONTACT.whatsappDisplay,
    whatsappHref: `https://wa.me/${digits}`,
    phoneHref: `tel:${CONTACT.phone}`,
    phoneDisplay: CONTACT.phoneDisplay,
  };
}

export function mapStateToDistrictDirectory(state: StateWelfareRecord): StateDistrictWelfareEntry {
  return {
    slug: state.slug,
    name: state.name,
    nativeName: state.nativeName,
    category: state.category,
    description: state.description,
    rsbName: state.rsb.boardName,
    rsbWebsite: state.rsb.officialWebsite,
    rsbAddress: state.rsb.address,
    rsbPhone: state.rsb.phone,
    rsbEmail: state.rsb.email,
    districtCount: state.districts.length,
    schemeCount: state.schemes.length,
    districts: state.districts.map((d) => ({
      id: d.id,
      slug: d.slug,
      district: d.district,
      officeDesignation: d.officeDesignation,
      address: d.address,
      phone: d.phone,
      email: d.email,
      websiteUrl: d.websiteUrl,
      sourceUrl: d.sourceUrl,
      status: d.status,
      verificationNote: d.verificationNote,
    })),
    fallbackSupport: buildFallbackSupport(),
  };
}

export const stateDistrictWelfareList: StateDistrictWelfareEntry[] = allStatesWelfareData.map(
  mapStateToDistrictDirectory
);

export const TOTAL_STATES_AND_UTS = stateDistrictWelfareList.length;

export const TOTAL_DISTRICTS_COUNT = stateDistrictWelfareList.reduce(
  (sum, s) => sum + s.districts.length,
  0
);

export function getStateDistrictDirectory(slug: string): StateDistrictWelfareEntry | undefined {
  const normalized = slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return stateDistrictWelfareList.find((s) => s.slug === normalized);
}
