/**
 * Tamil Nadu Ex-Servicemen Welfare Directory
 *
 * Data policy:
 * - Do not treat a missing field as zero or as confirmation that no office exists.
 * - District office emails below are transcribed from the TN Ex-Servicemen Welfare
 *   Department's published "District Welfare office Contact Details" PDF.
 * - The PDF contains 30 district rows, not all 38 current districts.
 * - Theni's row repeats the Nilgiris email in that PDF. It is deliberately NOT
 *   assigned as a verified Theni email here.
 * - ECHS records are transcribed from the official ECHS regional directory pages.
 * - CSD entries are from the CSD nominated URC PDF (published list; confirm current
 *   status and local access before displaying as open/current).
 * - State scheme amounts from district NIC pages can be stale. No amounts are
 *   hard-coded here unless supported by a current official circular.
 *
 * Last source review: 2026-11-11
 */

import type {
  CanteenRecord,
  DistrictOffice,
  EchFacility,
  SourceRecord,
  StateWelfareDirectory,
  WelfareScheme,
} from "@/lib/stateWelfareDirectory";

const TN_EXWEL_PDF: SourceRecord = {
  title: "District Welfare Office Contact Details – Department of Ex-Servicemen's Welfare, Tamil Nadu",
  url: "https://www.exwel.tn.gov.in/index/manual/E%20Gov_Data%20Validation%20form.pdf",
  publisher: "Government of Tamil Nadu, Department of Ex-Servicemen's Welfare",
  checkedOn: "2026-11-11",
  note: "Published list has 30 district rows; it is not a verified complete list of all 38 current districts."
};

const TN_EXWEL_PORTAL: SourceRecord = {
  title: "Department of Ex-Servicemen's Welfare, Tamil Nadu",
  url: "https://www.exwel.tn.gov.in/",
  publisher: "Government of Tamil Nadu",
  checkedOn: "2026-11-11"
};

const ECHS_DIRECTORY: SourceRecord = {
  title: "ECHS Regional Centres and attached Station HQs / Polyclinics directory",
  url: "https://www.echs.gov.in/regional_centres.php",
  publisher: "Central Organisation, Ex-Servicemen Contributory Health Scheme, Ministry of Defence",
  checkedOn: "2026-11-11",
  note: "Directory content can change. Confirm phone/email before relying on it."
};

const CSD_URC_PDF: SourceRecord = {
  title: "Nominated Unit Run Canteens (URC) for AFD-I purchase",
  url: "https://www.csdindia.gov.in/writereaddata/ContentImgs/2806201903List_of_nominated_URCs_28_Jun_2020.pdf",
  publisher: "Canteen Stores Department, Ministry of Defence",
  checkedOn: "2026-11-11",
  note: "This is a dated nominated-URC list (28 June 2020), not a current complete list of every CSD canteen."
};

const KSB_SCHEMES: SourceRecord = {
  title: "KSB Welfare Schemes",
  url: "https://desw.gov.in/ksb-welfare-schemes",
  publisher: "Department of Ex-Servicemen Welfare, Ministry of Defence",
  checkedOn: "2026-11-11",
  note: "Scheme detail pages on the KSB website are linked individually."
};

const PIB_KSB_REVISION: SourceRecord = {
  title: "Raksha Mantri approves 100% increase in financial assistance for Ex-Servicemen & dependents",
  url: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2179240",
  publisher: "Press Information Bureau, Ministry of Defence",
  checkedOn: "2026-11-11",
  note: "Historical announcement; check the current KSB scheme page for later revisions and effective dates."
};

const DISTRICT_NIC_PUDUKKOTTAI: SourceRecord = {
  title: "Ex-servicemen's Welfare Office – Pudukkottai District",
  url: "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
  publisher: "Pudukkottai District Administration, Government of Tamil Nadu",
  checkedOn: "2026-11-11",
  note: "Contains office address, phone/email and scheme descriptions; some scheme amounts may be historical. Confirm current circular before publishing amounts."
};

const DISTRICT_NIC_NILGIRIS: SourceRecord = {
  title: "Ex-Servicemen's Welfare – The Nilgiris District",
  url: "https://nilgiris.nic.in/departments/ex-servicemens-welfare/",
  publisher: "The Nilgiris District Administration, Government of Tamil Nadu",
  checkedOn: "2026-11-11"
};

const districtNames = [
  "Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore",
  "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kancheepuram",
  "Kanniyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai",
  "Nagapattinam", "Namakkal", "Perambalur", "Pudukkottai", "Ramanathapuram",
  "Ranipet", "Salem", "Sivagangai", "Tenkasi", "Thanjavur", "The Nilgiris",
  "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupattur",
  "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore",
  "Villupuram", "Virudhunagar"
];

const publishedDistrictEmails: Record<string, string> = {
  "Ariyalur": "exwelalr@tn.gov.in",
  "Chennai": "exwelchn@tn.gov.in",
  "Coimbatore": "exwelcbe@tn.gov.in",
  "Cuddalore": "exwelcud@tn.gov.in",
  "Dharmapuri": "exweldpi@tn.gov.in",
  "Dindigul": "exweldgl@tn.gov.in",
  "Erode": "exwelerd@tn.gov.in",
  "Kancheepuram": "exwelkpm@tn.gov.in",
  "Kanniyakumari": "exwelkkm@tn.gov.in",
  "Krishnagiri": "exwelkgi@tn.gov.in",
  "Madurai": "exwelmdu@tn.gov.in",
  "Nagapattinam": "exwelngp@tn.gov.in",
  "Namakkal": "exwelnmk@tn.gov.in",
  "Pudukkottai": "exwelpdk@tn.gov.in",
  "Ramanathapuram": "exwelrmd@tn.gov.in",
  "Salem": "exwelslm@tn.gov.in",
  "Sivagangai": "exwelsvg@tn.gov.in",
  "Thanjavur": "exweltnj@tn.gov.in",
  "The Nilgiris": "exwelnlg@tn.gov.in",
  // Theni is omitted: source PDF repeats exwelnlg@tn.gov.in for Theni.
  "Thoothukudi": "exweltut@tn.gov.in",
  "Tiruchirappalli": "exweltry@tn.gov.in",
  "Tirunelveli": "exweltnv@tn.gov.in",
  "Tiruppur": "exweltup@tn.gov.in",
  "Tiruvallur": "exweltlr@tn.gov.in",
  "Tiruvannamalai": "exweltvm@tn.gov.in",
  "Tiruvarur": "exweltvr@tn.gov.in",
  "Vellore": "exwelvel@tn.gov.in",
  "Villupuram": "exwelvpm@tn.gov.in",
  "Virudhunagar": "exwelvnr@tn.gov.in"
};

const districtOfficialPages: Record<string, string> = {
  "Pudukkottai": "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
  "The Nilgiris": "https://nilgiris.nic.in/departments/ex-servicemens-welfare/"
};

export const tamilNaduDistrictOffices: DistrictOffice[] = districtNames.map((district) => {
  const email = publishedDistrictEmails[district] ?? null;
  const isPublished = Boolean(email);

  return {
    district,
    slug: district.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
    officeDesignation: "Assistant Director / District Ex-Servicemen Welfare Office (confirm district-specific designation)",
    email,
    phone: null,
    address: null,
    officialDistrictPage: districtOfficialPages[district] ?? null,
    source: [
      TN_EXWEL_PDF,
      ...(district === "Pudukkottai" ? [DISTRICT_NIC_PUDUKKOTTAI] : []),
      ...(district === "The Nilgiris" ? [DISTRICT_NIC_NILGIRIS] : [])
    ],
    status: isPublished ? "officially-published" : "needs-confirmation",
    verificationNote: isPublished
      ? "Email is published against this district in the Tamil Nadu Ex-Servicemen Welfare Department PDF. Verify deliverability and current office assignment before relying on it."
      : district === "Theni"
        ? "The official PDF repeats the Nilgiris email for Theni. Email deliberately withheld pending confirmation."
        : "District is included in the current 38-district list, but a district-specific Ex-Servicemen Welfare office email/contact was not established from the cited official directory."
  };
});

export const tamilNaduKnownDistrictOfficeDetails: DistrictOffice[] = [
  {
    district: "Pudukkottai",
    slug: "pudukkottai",
    officeDesignation: "Assistant Director of Ex-Servicemen's Welfare",
    email: "exwelpdk@tn.gov.in",
    phone: "04322-236593",
    address: "Kalyanaramapuram 1st Street, Thirukokarnam, Pudukkottai – 622002",
    officialDistrictPage: "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
    source: [DISTRICT_NIC_PUDUKKOTTAI],
    status: "officially-published",
    verificationNote: "Address, phone and email are published on the district NIC page. Call to confirm before visiting."
  },
  {
    district: "The Nilgiris",
    slug: "the-nilgiris",
    officeDesignation: "Assistant Director, Ex-Servicemen Welfare",
    email: "exwelnlg@tn.gov.in",
    phone: "0423-2444078",
    address: "108, Good Shed Road, Udhagamandalam, The Nilgiris – 643001",
    officialDistrictPage: "https://nilgiris.nic.in/departments/ex-servicemens-welfare/",
    source: [DISTRICT_NIC_NILGIRIS],
    status: "officially-published",
    verificationNote: "Details are published on the district NIC page. Call to confirm before visiting."
  }
];

export const tamilNaduEchsFacilities: EchFacility[] = [
  {
    id: "echs-chennai",
    name: "Chennai ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Chennai",
    clinicType: "Type B",
    officer: "Col Abdul Razak Khadar (Retd)",
    phone: "044-22330790, 044-22314274",
    mobile: "944675922",
    email: "chennai@echs.gov.in",
    address: "C/o MH Chennai, Defence Colony Road, Ekkattuthangal, Chennai – 600032",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-avadi",
    name: "Avadi ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Tiruvallur",
    clinicType: "Type C",
    officer: "Comdt N. Rajendran (Retd) (as rendered in directory; confirm current OIC)",
    phone: "044-26840147, 044-26840270",
    mobile: "9445050147",
    email: "avadi@echs.gov.in",
    address: "C/o MH Avadi, HVF Road, Avadi – 600054",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-kanchipuram",
    name: "Kanchipuram ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Kancheepuram",
    clinicType: "Type C",
    officer: "Lt Col M. O. Pillai (Retd)",
    phone: "044-27230385",
    mobile: "9445918798",
    email: "kanchipuram@echs.gov.in",
    address: "96B, Bharathidasan Street, Mamalla Nagar, Kanchipuram, Tamil Nadu – 631501",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-cuddalore",
    name: "Cuddalore ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Cuddalore",
    clinicType: "Type D",
    officer: "Lt Col D. Gangadaran (Retd)",
    phone: "04142-294747",
    mobile: "8300646747",
    email: "cuddalore@echs.gov.in",
    address: "No. 76, Seetharam Nagar, Pudupalayam, Cuddalore, Tamil Nadu – 607001",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-villupuram",
    name: "Villupuram ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Villupuram",
    clinicType: "Type D",
    officer: "Wg Cdr N. Sudhakaran Palli (Retd)",
    phone: "04146-226015, 04146-290241",
    mobile: "8300686015",
    email: "villupuram@echs.gov.in",
    address: "House No. 18-B, Chairman Chidambaram Street, West Shanmugapuram Colony, Villupuram, Tamil Nadu – 605602",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-nagapattinam",
    name: "Nagapattinam ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Nagapattinam",
    clinicType: "Type D",
    officer: "Lt Col Manoharan J (Retd)",
    phone: "04365-220907",
    mobile: "9042991575",
    email: "nagapattinam@echs.gov.in",
    address: "No. 28, Perumal West Street, Nagapattinam, Tamil Nadu – 611001",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-thiruvannamalai",
    name: "Tiruvannamalai ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Tiruvannamalai",
    clinicType: "Type C",
    officer: "Lt Col C. M. Thangaraj",
    phone: "04175-221163",
    mobile: "8300851163",
    email: "thiruvannamalai@echs.gov.in",
    address: "No. 27/9, 6th Street, Gandhinagar, Tiruvannamalai – 606602",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-tambaram",
    name: "Tambaram ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Chengalpattu",
    officer: "Col Prakash Kumar MP (Retd)",
    phone: "7305176850",
    mobile: null,
    email: "tambram@echs.gov.in",
    address: "C/o Air Force Station Tambaram East, Chennai – 600046",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-island-ground",
    name: "Chennai (Island Ground) ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Chennai",
    clinicType: "Type D",
    officer: "Lt Col M. Manickaraj",
    phone: "044-25673344, 044-25673343",
    mobile: "9445849480",
    email: "chn.islandgnd@echs.gov.in",
    address: "Island Ground, Fort St George, Chennai – 600009",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-vellore",
    name: "Vellore ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Vellore",
    officer: "Lt Col Vageesan R (Retd)",
    phone: null,
    mobile: "8122210200",
    email: "vellore@echs.gov.in",
    address: "Army Veterans Welfare Complex, VIT Post, Vellore – 632014",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-kumbakonam",
    name: "Kumbakonam ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Thanjavur",
    clinicType: "Type D",
    officer: "Col K. Arutchelvam (Retd)",
    phone: "0435-2900109",
    mobile: "8300469269",
    email: "kumbakonam@echs.gov.in",
    address: "Door No. 1/18 (New No. 21), Third Street, Venkatesh Nagar, Setty Mandapam, Kumbakonam, Thanjavur, Tamil Nadu – 612001",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-coimbatore",
    name: "Coimbatore ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Coimbatore",
    clinicType: "Type C",
    officer: "Gp Capt S. Sriram (Retd)",
    phone: "0422-2220233, 0422-2222442",
    mobile: "9573965051",
    email: "coimbatore@echs.gov.in",
    address: "C/o 6 Air Force Hospital, Red Fields, Coimbatore – 641018",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-salem",
    name: "Salem ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Salem",
    clinicType: "Type C",
    officer: "Lt Col R. Srinivasan (Retd)",
    phone: "0427-2314707",
    mobile: "9442482602",
    email: "salem@echs.gov.in",
    address: "House No. 3/34, 5/34 Subramaniyapuram Extension, Salem, Tamil Nadu (PIN in directory should be reconfirmed)",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-srivilliputtur",
    name: "Srivilliputtur ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Virudhunagar",
    clinicType: "Type C",
    officer: "Lt Col M. Manivannan (Retd)",
    phone: "04563-263524",
    mobile: "7760251615",
    email: "srivilliputtur@echs.gov.in",
    address: "3/109-P, Melapthottiyapatti Road, Pillaiyarnatham (BO), Srivilliputtur – 626125",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-dindigul",
    name: "Dindigul ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Dindigul",
    clinicType: "Type D",
    officer: "Lt Col N. Veeramani (Retd)",
    phone: "0451-2460341",
    mobile: "9003535587",
    email: "madurai@echs.gov.in",
    address: "4/552, Dr. Abdul Kalam Road, Thirumalaikeni Nagar, Sennamanaickenpatti, Dindigul – 624004",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-krishnagiri",
    name: "Krishnagiri ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Krishnagiri",
    clinicType: "Type C",
    officer: "Lt Col Srinivasan (Retd)",
    phone: "9488179110",
    mobile: "7708284278",
    email: "krishnagiri@echs.gov.in",
    address: "1/307, Mahalaxmi Nagar, Opposite Murugan Temple, Chennai Salai, Krishnagiri – 635001",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-madurai",
    name: "Madurai ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Madurai",
    clinicType: "Type C",
    officer: "Col P. Balasubramanian (Retd)",
    phone: "0452-2640410, 0452-2643412",
    mobile: "7837121212",
    email: "madurai@echs.gov.in",
    address: "First Floor, No. 1 & 2, Alamelu Nagar, Pattimedu, Anaiyur Post, P&T Nagar, Madurai – 625017",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-trichy",
    name: "Tiruchirappalli ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Tiruchirappalli",
    clinicType: "Type C",
    officer: "Lt Col R. Muruganantham (Retd)",
    phone: "0431-2424945, 0431-2420946",
    mobile: "7507066650",
    email: "tiruchirapalli@echs.gov.in",
    address: "Near Joint Director of Agriculture Office, Mannarpuram 4th Road, Tiruchirappalli – 620020",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-theni",
    name: "Theni ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Theni",
    clinicType: "Type D",
    officer: "Wg Cdr Krishnasamy V (Retd)",
    phone: "0456-291974",
    mobile: "9611635849",
    email: "theni@echs.gov.in",
    address: "29, Vasuki Colony, Karuvel Nayakan Patti, Kunnur Post, Theni – 625531",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-wellington",
    name: "Wellington ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "The Nilgiris",
    clinicType: "Type D",
    officer: "Col J. Henry Robert (Retd)",
    phone: "0423-2960221",
    mobile: "8300498140",
    email: "wellington@echs.gov.in",
    address: "PO & Tehsil Wellington, Barracks, The Nilgiris – 643231",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-ramanathapuram",
    name: "Ramanathapuram ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Ramanathapuram",
    clinicType: "Type D",
    officer: "Dr G. Vinoth",
    phone: "04577-220088",
    mobile: "8072954527",
    email: "ramnathapuram@echs.gov.in",
    address: "Nehru Nagar, Ramanathapuram – 623504",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-erode",
    name: "Erode ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Erode",
    clinicType: "Type D",
    officer: "Lt Col Girish C. T. (Retd)",
    phone: "0424-2225099",
    mobile: "9488440197",
    email: "erode@echs.gov.in",
    address: "106/2, First Floor, Jawans Bhawan Building, Erode – 638001",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-sivagangai",
    name: "Sivagangai ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Sivagangai",
    clinicType: "Type D",
    officer: "Col C. Thennarasu",
    phone: "04575-299901",
    mobile: "9944792584",
    email: "sivagangai@echs.gov.in",
    address: "Building No. 1660, Ward No. 5, Alagumeiganapuram, Panangadi Road, near Masjid, Sivagangai – 630561",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-nagercoil",
    name: "Nagercoil ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Kanniyakumari",
    clinicType: "Type D",
    officer: "Col D. John Bosco (Retd)",
    phone: "04652-298151, 04652-223050",
    mobile: "9625287724",
    email: "nagarcoil@echs.gov.in",
    address: "Kaliangadu, Erachakulam Road, Parvathipuram, Nagercoil – 629003",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "echs-tuticorin",
    name: "Tuticorin ECHS Polyclinic",
    facilityType: "Polyclinic",
    district: "Thoothukudi",
    officer: "Lt Col Prasannan Pillai B (Retd)",
    phone: "0461-2390317",
    mobile: "9489051316",
    email: "tuticorin@echs.gov.in",
    address: "5G/7 and 8, First Floor, CSD Canteen, Pali Road (West), Ganesh Nagar, Tuticorin – 628008",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  }
];

export const tamilNaduEchsStationHeadquarters: EchFacility[] = [
  {
    id: "shq-chennai",
    name: "Station Headquarters (ECHS), Chennai",
    facilityType: "Station Headquarters",
    district: "Chennai",
    officer: "Lt Col A. Nagpal",
    phone: "044-25671713",
    mobile: "9444870617",
    email: "shqchennai@echs.gov.in",
    address: "Fort St George, Chennai – 600009",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "shq-coimbatore",
    name: "Station Headquarters ECHS Cell, Coimbatore",
    facilityType: "Station Headquarters",
    district: "Coimbatore",
    officer: "Col Kannan S",
    phone: "0422-2312281",
    mobile: "9449030013",
    email: "shqcoimbatore@echs.gov.in",
    address: "Red Fields, Coimbatore – 641018",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "shq-trichy",
    name: "Station Headquarters ECHS Cell, Tiruchirappalli",
    facilityType: "Station Headquarters",
    district: "Tiruchirappalli",
    officer: "Lt Col Ravichandiran TN",
    phone: "0431-2566192, 0431-2413440",
    mobile: "9488852718",
    email: "shqtirpalli@echs.gov.in",
    address: "Garuda Lines, Tiruchirappalli",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "shq-thanjavur",
    name: "Station Headquarters ECHS Cell, 47 Wing, Thanjavur",
    facilityType: "Station Headquarters",
    district: "Thanjavur",
    officer: "Gp Capt Sumit Garg VM",
    phone: "04362-228201",
    mobile: null,
    email: "thanjai.123@echs.gov.in",
    address: "47 Wing, Air Force Station, Pudukkottai Road, Thanjavur – 613005",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  },
  {
    id: "shq-tambaram",
    name: "Station Headquarters ECHS Cell, Air Force Station Tambaram",
    facilityType: "Station Headquarters",
    district: "Chengalpattu",
    officer: "Sqn Ldr Vikash Singh",
    phone: "044-61333145",
    mobile: "8890538930",
    email: "wecareparty.1@gov.in",
    address: "Air Force Station Tambaram East, Chennai – 600046",
    source: ECHS_DIRECTORY,
    status: "officially-published"
  }
];

export const tamilNaduCanteens: CanteenRecord[] = [
  {
    id: "urc-chennai-hq-dba",
    station: "Chennai",
    district: "Chennai",
    unitRunCanteens: ["URC, HQ Dakshin Bharat Area Station Canteen, Chennai"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=HQ+Dakshin+Bharat+Area+Station+Canteen+Chennai",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Verify current operation, public access and contact with the unit before publishing as an active canteen."
  },
  {
    id: "urc-chennai-ota",
    station: "Chennai",
    district: "Chennai",
    unitRunCanteens: ["URC, Officers Training Academy (OTA), Chennai"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Officers+Training+Academy+Chennai",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Verify current operation and eligibility/access before publication."
  },
  {
    id: "urc-tambaram-af",
    station: "Tambaram",
    district: "Chengalpattu",
    unitRunCanteens: ["URC, Air Force Station, Tambaram"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Air+Force+Station+Tambaram",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Confirm current status and access."
  },
  {
    id: "urc-ins-adyar",
    station: "Chennai",
    district: "Chennai",
    unitRunCanteens: ["URC, INS Adyar"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=INS+Adyar+Chennai",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Confirm current status and access."
  },
  {
    id: "urc-vellore",
    station: "Vellore",
    district: "Vellore",
    unitRunCanteens: ["Golden Palm Canteen, Vellore"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Golden+Palm+Canteen+Vellore",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Verify current address, operation and contact."
  },
  {
    id: "urc-trichy",
    station: "Tiruchirappalli",
    district: "Tiruchirappalli",
    unitRunCanteens: ["Golden Palm Canteen, Trichy"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Golden+Palm+Canteen+Tiruchirappalli",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Verify current address, operation and contact."
  },
  {
    id: "urc-tirunelveli",
    station: "Tirunelveli",
    district: "Tirunelveli",
    unitRunCanteens: ["Golden Palm Canteen, Tirunelveli"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Golden+Palm+Canteen+Tirunelveli",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Verify current address, operation and contact."
  },
  {
    id: "urc-wellington-station",
    station: "Wellington",
    district: "The Nilgiris",
    unitRunCanteens: ["Station Canteen, Wellington", "URC, DSSC, Wellington"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Defence+Services+Staff+College+Wellington",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Both entries are named in CSD nominated URC PDF. Verify current status and access."
  },
  {
    id: "urc-coimbatore",
    station: "Coimbatore",
    district: "Coimbatore",
    unitRunCanteens: ["Station Canteen, Coimbatore", "URC, Air Force Administrative College (AFAC), Coimbatore"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=Station+Canteen+Coimbatore",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Both entries are named in CSD nominated URC PDF. Verify current status and access."
  },
  {
    id: "urc-thanjavur",
    station: "Thanjavur",
    district: "Thanjavur",
    unitRunCanteens: ["URC, 47 Wing Air Force, Thanjavur"],
    address: null,
    phone: null,
    mapsSearchUrl: "https://www.google.com/maps/search/?api=1&query=47+Wing+Air+Force+Station+Thanjavur",
    source: CSD_URC_PDF,
    status: "historical-list-confirm-current",
    verificationNote: "Named in CSD nominated URC PDF. Verify current status and access."
  }
];

export const tamilNaduWelfareSchemes: WelfareScheme[] = [
  {
    id: "tn-world-war-veteran-grant",
    name: "Lifetime grant to World War veterans",
    level: "State",
    summary: "A state benevolent-fund assistance category listed by Pudukkottai District Administration.",
    eligibilitySummary: "World War veterans; confirm current state rules and beneficiary criteria with the district Ex-Servicemen Welfare Office.",
    amount: null,
    applicationRoute: "Contact the district Assistant Director of Ex-Servicemen's Welfare and obtain the current application/checklist.",
    officialUrl: "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
    source: DISTRICT_NIC_PUDUKKOTTAI,
    status: "needs-confirmation",
    note: "The district page contains a grant amount, but it may be historical. Amount intentionally omitted until a current Government Order/circular is checked."
  },
  {
    id: "tn-education-assistance",
    name: "Education assistance for children of ex-servicemen",
    level: "State",
    summary: "Education assistance is listed by district Ex-Servicemen Welfare offices; specific course, rank, income and academic conditions must be checked.",
    eligibilitySummary: "Eligible children/dependants of ex-servicemen under the applicable Tamil Nadu scheme rules.",
    amount: null,
    applicationRoute: "Apply through the relevant district Ex-Servicemen Welfare Office using the current prescribed form and supporting certificates.",
    officialUrl: "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
    source: DISTRICT_NIC_PUDUKKOTTAI,
    status: "needs-confirmation",
    note: "Do not copy old monthly grant figures from district pages without checking the latest state order."
  },
  {
    id: "tn-marriage-assistance",
    name: "Marriage assistance",
    level: "State",
    summary: "Marriage assistance for eligible daughters of ex-servicemen is listed by Tamil Nadu district welfare offices.",
    eligibilitySummary: "Subject to the current state scheme's rank, family, number-of-daughters, income and application conditions.",
    amount: null,
    applicationRoute: "Contact the district Ex-Servicemen Welfare Office before the event and request the current eligibility and application checklist.",
    officialUrl: "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
    source: DISTRICT_NIC_PUDUKKOTTAI,
    status: "needs-confirmation",
    note: "A 2026 Tamil Nadu announcement has been reported, but the operative Government Order and detailed conditions should be obtained before publishing a final amount."
  },
  {
    id: "tn-house-repair-assistance",
    name: "House repair assistance",
    level: "State",
    summary: "House repair assistance is listed for specified vulnerable ex-servicemen and family categories.",
    eligibilitySummary: "Only the categories and conditions specified in the current Tamil Nadu Government order are eligible.",
    amount: null,
    applicationRoute: "Contact the district Ex-Servicemen Welfare Office for current rules, income/ownership conditions and documents.",
    officialUrl: "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
    source: DISTRICT_NIC_PUDUKKOTTAI,
    status: "needs-confirmation",
    note: "Older district-page amounts are not treated as current."
  },
  {
    id: "tn-medical-assistance",
    name: "Medical assistance for eligible non-ECHS beneficiaries",
    level: "State",
    summary: "Medical assistance is listed in district welfare information for eligible ex-servicemen who are not ECHS members.",
    eligibilitySummary: "Confirm non-ECHS status, covered treatment, financial limits and required medical records with the district office.",
    amount: null,
    applicationRoute: "Obtain prior guidance from the district Ex-Servicemen Welfare Office before incurring expenditure where required.",
    officialUrl: "https://pudukkottai.nic.in/ex-servicemens-welfare-office/",
    source: DISTRICT_NIC_PUDUKKOTTAI,
    status: "needs-confirmation",
    note: "Amount and reimbursement rules require current circular verification."
  },
  {
    id: "ksb-penury-grant",
    name: "KSB Penury Grant (RMEWF)",
    level: "Central",
    summary: "Lifetime financial assistance for eligible elderly non-pensioner ex-servicemen and widows.",
    eligibilitySummary: "Non-pensioner ESM or widow at Havildar/equivalent rank or below; normally age 65 by 1 April of the financial year. A widow of an existing recipient may qualify without meeting the age condition.",
    amount: "₹8,000 per month, paid annually for life (effective 1 November 2026)",
    applicationRoute: "Apply through the KSB web portal and submit the application for recommendation by the relevant ZSB.",
    officialUrl: "https://ksb.gov.in/ex-servicemen-penury.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "Check KSB's current document checklist and renewal/life-certificate requirements before applying."
  },
  {
    id: "ksb-education-grant",
    name: "KSB Education Grant (RMEWF)",
    level: "Central",
    summary: "Education assistance for eligible children of ESM and widows, and for widows pursuing postgraduate study.",
    eligibilitySummary: "Generally for ESM/widows up to Havildar/equivalent rank; covers school through undergraduate study for up to two eligible children and a two-year postgraduate course for widows. Professional/technical courses and applicants receiving similar benefits are excluded.",
    amount: "₹2,000 per month per beneficiary (maximum two children, subject to KSB rules)",
    applicationRoute: "Apply online through KSB for the academic year and submit to the relevant ZSB for verification.",
    officialUrl: "https://ksb.gov.in/education-of-Children-Widows-of-esm.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "Applications are subject to KSB's academic-year schedule, course rules and document checklist."
  },
  {
    id: "ksb-daughter-marriage",
    name: "KSB Daughter's Marriage / Widow Remarriage Grant",
    level: "Central",
    summary: "One-time financial assistance for eligible daughters of ex-servicemen and eligible widow remarriage.",
    eligibilitySummary: "ESM, widow or orphan daughter; ESM rank Havildar/equivalent or below. Apply within 180 days of the marriage; the daughter must be over 18 and no similar State/Service grant may have been received.",
    amount: "₹1,00,000 per eligible daughter for applications dated after 31 October 2026 (maximum two daughters)",
    applicationRoute: "Apply online through KSB within 180 days of the marriage; the relevant ZSB and RSB verify and recommend the application.",
    officialUrl: "https://ksb.gov.in/marriage-of-esm-daughters.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "The KSB page contains an older ₹50,000 rate in its general section as well as a later ₹1,00,000 revision. Confirm the applicable rate and widow-remarriage conditions with KSB."
  },
  {
    id: "ksb-disabled-child",
    name: "Assistance to 100% disabled children of ESM",
    level: "Central",
    summary: "KSB lists financial assistance for eligible 100% disabled children of ex-servicemen.",
    eligibilitySummary: "For a legitimate child with 100% disability of an ESM/widow at JCO/equivalent rank or below, not receiving another official disability benefit, with ZSB recommendation.",
    amount: "₹3,000 per month, paid annually",
    applicationRoute: "Apply on the prescribed form through the relevant ZSB; check the current annual deadline and renewal requirements.",
    officialUrl: "https://ksb.gov.in/disabled-child-of-esm.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "The KSB page states that an approved grant continues for the beneficiary's lifetime, subject to annual life-certificate requirements."
  },
  {
    id: "ksb-medical-non-pensioner",
    name: "Medical assistance to non-pensioner ESM",
    level: "Central",
    summary: "Financial assistance for routine medical treatment of eligible non-pensioner ESM or widows.",
    eligibilitySummary: "For non-pensioner ESM/widows at Havildar/equivalent rank or below; expenses must be at recognized government hospitals at CGHS/ECHS rates, and the application is subject to ZSB/RSB recommendation.",
    amount: "Up to ₹50,000 per financial year (confirm the applicable ceiling with KSB)",
    applicationRoute: "Apply in the prescribed format through the relevant ZSB within 180 days of hospital discharge or the last prescription.",
    officialUrl: "https://ksb.gov.in/medical-treatment-of-esm.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "The KSB page has a conflicting subsequent-grant ceiling; confirm the payable limit and eligible treatment before applying."
  },
  {
    id: "ksb-orphan-children",
    name: "Assistance to orphan children of ESM",
    level: "Central",
    summary: "KSB lists assistance for eligible orphaned children of ex-servicemen.",
    eligibilitySummary: "For a legitimate orphaned child of an ESM; sons must be under 21 and daughters unmarried, with a recommendation from the relevant ZSB.",
    amount: "₹3,000 per month, paid annually",
    applicationRoute: "Apply through the relevant ZSB with service, death, identity and bank documents; the ZSB forwards eligible applications through the RSB to KSB.",
    officialUrl: "https://ksb.gov.in/orphan-children-of-esm.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "The KSB page says the grant continues while eligibility conditions are met; orphaned sons' grants cease when they turn 21."
  },
  {
    id: "ksb-widow-vocational-training",
    name: "Vocational training assistance for widows of ESM",
    level: "Central",
    summary: "KSB lists financial assistance for eligible vocational training undertaken by widows of ex-servicemen.",
    eligibilitySummary: "For widows of ESM at Havildar/equivalent rank or below who successfully complete vocational training and meet KSB's employment and recommendation conditions.",
    amount: "Up to ₹50,000 as a one-time grant after successful completion",
    applicationRoute: "Apply through the relevant ZSB with training-completion and employment documents, following KSB's current annual schedule.",
    officialUrl: "https://ksb.gov.in/vocational-training-of-widows-of-esm.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "Confirm eligible training, documentation and application timing with the ZSB/RSB."
  },
  {
    id: "ksb-serious-disease-treatment",
    name: "Assistance for treatment of serious diseases (AFFDF)",
    level: "Central",
    summary: "Medical assistance for eligible non-pensioner ESM of all ranks and widows for KSB-listed serious diseases.",
    eligibilitySummary: "Applicants must be non-pensioners, not ECHS members or using AFMS facilities, and treatment must be at an approved government hospital at CGHS/ECHS rates with ZSB recommendation.",
    amount: "Up to ₹1,50,000 one time; cancer/dialysis up to ₹75,000 per year",
    applicationRoute: "Apply in the prescribed format through the relevant ZSB with medical bills, hospital records and supporting documents.",
    officialUrl: "https://ksb.gov.in/treatment-of-serious-diseases.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "KSB lists specific covered diseases and different reimbursement percentages by rank; check its current scheme document."
  },
  {
    id: "ksb-mobility-equipment",
    name: "Mobility equipment assistance for disabled ESM (AFFDF)",
    level: "Central",
    summary: "Financial assistance toward a modified scooter for eligible ESM disabled after retirement.",
    eligibilitySummary: "For ESM with at least 50% disability arising after retirement, not covered by a similar Service scheme, able to use the equipment and recommended by the relevant ZSB.",
    amount: "Up to ₹1,00,000",
    applicationRoute: "Apply in the prescribed format through the relevant ZSB with disability certification and a dealer's equipment estimate.",
    officialUrl: "https://ksb.gov.in/procuring-mobility-equipment.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "The scheme page requires purchase and registration evidence after payment; confirm the current process with KSB."
  },
  {
    id: "ksb-home-loan-interest-subsidy",
    name: "Home-loan interest subsidy for war casualties (AFFDF)",
    level: "Central",
    summary: "Interest subsidy toward a housing-construction loan for eligible war-bereaved, war-disabled and attributable peacetime casualties.",
    eligibilitySummary: "Available to eligible casualties of all ranks; 50% of qualifying interest is reimbursable, subject to KSB conditions and the capped loan amount.",
    amount: "50% of qualifying interest; KSB states a ₹1,00,000 limit and a maximum period of five years",
    applicationRoute: "Apply with the relevant ZSB's recommendation and lender certificates/documents specified by KSB.",
    officialUrl: "https://ksb.gov.in/interest-subsidy-on-home-loan.htm",
    source: KSB_SCHEMES,
    status: "central-scheme",
    note: "The KSB page is unclear whether the ₹1,00,000 limit applies to the eligible loan amount or subsidy. Confirm the cap and casualty-category eligibility with KSB."
  }
];

export const tamilNaduWelfareDirectoryMeta = {
  state: "Tamil Nadu",
  stateSlug: "tamil-nadu",
  currentDistrictCount: 38,
  districtOfficeEmailRowsInSource: 30,
  districtOfficeEmailsVerifiedFromSource: 29,
  districtOfficeContactsStillToConfirm: 9,
  echsPolyclinicRecords: tamilNaduEchsFacilities.length,
  echsStationHeadquartersRecords: tamilNaduEchsStationHeadquarters.length,
  canteenStationRecords: tamilNaduCanteens.length,
  lastReviewed: "2026-11-11",
  disclaimer:
    "Official-source directory, not a government service or endorsement. Contact details and scheme rules can change. Verify with the relevant department before travel, payment or application."
};

export const tamilNaduOfficialSources = {
  stateExServicemenWelfare: "https://www.exwel.tn.gov.in/",
  districtOfficeContactPdf: TN_EXWEL_PDF.url,
  echsDirectory: ECHS_DIRECTORY.url,
  csdOfficialSite: "https://csdindia.gov.in/",
  csdNominatedUrcPdf: CSD_URC_PDF.url,
  centralKsbSchemes: KSB_SCHEMES.url,
  pibRevisedKsbGrantAnnouncement: PIB_KSB_REVISION.url
};

export const tamilNaduWelfareDirectory: StateWelfareDirectory = {
  state: tamilNaduWelfareDirectoryMeta.state,
  stateSlug: tamilNaduWelfareDirectoryMeta.stateSlug,
  districts: tamilNaduDistrictOffices,
  districtOfficeDetails: tamilNaduKnownDistrictOfficeDetails,
  echsFacilities: tamilNaduEchsFacilities,
  echsStationHeadquarters: tamilNaduEchsStationHeadquarters,
  canteens: tamilNaduCanteens,
  schemes: tamilNaduWelfareSchemes,
  officialSources: tamilNaduOfficialSources,
  lastReviewed: tamilNaduWelfareDirectoryMeta.lastReviewed,
  disclaimer: tamilNaduWelfareDirectoryMeta.disclaimer
};

// Convenience helper for your UI.
export function getTamilNaduDistrictData(districtSlug: string) {
  const district = tamilNaduDistrictOffices.find((item) => item.slug === districtSlug);
  if (!district) return null;

  return {
    district,
    officeDetails: tamilNaduKnownDistrictOfficeDetails.find(
      (item) => item.slug === districtSlug
    ) ?? null,
    echsPolyclinics: tamilNaduEchsFacilities.filter(
      (item) => item.district.toLowerCase() === district.district.toLowerCase()
    ),
    echsStationHeadquarters: tamilNaduEchsStationHeadquarters.filter(
      (item) => item.district.toLowerCase() === district.district.toLowerCase()
    ),
    canteens: tamilNaduCanteens.filter(
      (item) => item.district.toLowerCase() === district.district.toLowerCase()
    ),
    schemes: tamilNaduWelfareSchemes
  };
}
