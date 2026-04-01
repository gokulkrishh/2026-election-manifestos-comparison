import type { Category, PartyKey } from "./categories";

export type PromiseType =
  | "cash_transfer"
  | "freebie"
  | "scheme"
  | "infrastructure"
  | "reform"
  | "target";

export type ManifestoPromise = {
  id: string;
  title: string;
  description: string;
  category: Category;
  type: PromiseType;
  monetaryValue?: string;
  beneficiaries?: string;
  estimatedAnnualCost?: number; // in crores
  isNew: boolean;
};

export const manifestoData: Record<PartyKey, ManifestoPromise[]> = {
  DMK: [
    // ── Welfare & Cash Transfers ──
    {
      id: "dmk-w1",
      title: "Kalaignar Women's Rights Scheme",
      description:
        "Monthly cash transfer doubled from Rs. 1,000 to Rs. 2,000 for women heading ration card households",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 2,000/month",
      beneficiaries: "~1.31 crore women",
      estimatedAnnualCost: 31440,
      isNew: false,
    },
    {
      id: "dmk-w2",
      title: "Senior Citizen Pension Increase",
      description:
        "Thayyumaanavar scheme pension increased from Rs. 1,200 to Rs. 2,000 per month",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 2,000/month",
      beneficiaries: "~40 lakh seniors",
      estimatedAnnualCost: 9600,
      isNew: false,
    },
    {
      id: "dmk-w3",
      title: "Disability Allowance Increase",
      description:
        "Monthly allowance for persons with disabilities increased from Rs. 1,500 to Rs. 2,500",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 2,500/month",
      beneficiaries: "~10 lakh PwD",
      estimatedAnnualCost: 3000,
      isNew: false,
    },
    {
      id: "dmk-w4",
      title: "Fishing Ban Relief Increase",
      description:
        "Relief during monsoon fishing ban increased from Rs. 8,000 to Rs. 12,000",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 12,000/season",
      beneficiaries: "Fishing community",
      estimatedAnnualCost: 500,
      isNew: false,
    },
    {
      id: "dmk-w5",
      title: "Journalist Pension Increase",
      description:
        "Journalist pension increased from Rs. 5,000 to Rs. 7,500/month with enhanced medical and death benefits",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 7,500/month",
      beneficiaries: "Journalists",
      estimatedAnnualCost: 50,
      isNew: false,
    },
    {
      id: "dmk-w6",
      title: "Trader Pension Increase",
      description:
        "Small trader pension increased from Rs. 1,200 to Rs. 2,000/month",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 2,000/month",
      beneficiaries: "Small traders",
      estimatedAnnualCost: 400,
      isNew: false,
    },
    {
      id: "dmk-w7",
      title: "Hajj Pilgrimage Subsidy",
      description:
        "Rs. 25,000 per person for Hajj pilgrimage. Rs. 65 crore Haj House in Chennai",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 25,000/person",
      beneficiaries: "~8,000/year",
      estimatedAnnualCost: 52,
      isNew: false,
    },

    // ── Freebies ──
    {
      id: "dmk-f1",
      title: "Free Breakfast Scheme",
      description:
        "Free hot breakfast daily for 19.34 lakh schoolchildren, to be expanded further",
      category: "freebies",
      type: "freebie",
      beneficiaries: "19.34 lakh children",
      estimatedAnnualCost: 580,
      isNew: false,
    },
    {
      id: "dmk-f2",
      title: "Free Textbooks & Uniforms",
      description:
        "Free textbooks and uniforms for all government school students",
      category: "freebies",
      type: "freebie",
      beneficiaries: "All govt school students",
      estimatedAnnualCost: 300,
      isNew: false,
    },
    {
      id: "dmk-f3",
      title: "Free Bus Travel for Women",
      description: "Free travel scheme for women on government buses",
      category: "freebies",
      type: "freebie",
      beneficiaries: "All women",
      estimatedAnnualCost: 1200,
      isNew: false,
    },
    {
      id: "dmk-f4",
      title: "Free Electricity for Farmers",
      description: "Free electricity connections for 2 lakh farmers",
      category: "freebies",
      type: "freebie",
      beneficiaries: "2 lakh farmers",
      estimatedAnnualCost: 400,
      isNew: true,
    },

    // ── Education ──
    {
      id: "dmk-e1",
      title: "NEET Exemption Pursuit",
      description:
        "Continue pursuing NEET exemption for state medical admissions",
      category: "education",
      type: "reform",
      isNew: false,
    },
    {
      id: "dmk-e2",
      title: "Global Talent Gateway Centers",
      description:
        "World-class skill centers in Chennai, Trichy, Madurai, Salem, Coimbatore",
      category: "education",
      type: "infrastructure",
      estimatedAnnualCost: 500,
      isNew: true,
    },
    {
      id: "dmk-e3",
      title: "Free Skill Training with Stipend",
      description:
        "Free training for 5 lakh students with Rs. 1,500 monthly stipend and global certifications",
      category: "education",
      type: "scheme",
      monetaryValue: "Rs. 1,500/month stipend",
      beneficiaries: "5 lakh students",
      estimatedAnnualCost: 450,
      isNew: true,
    },
    {
      id: "dmk-e4",
      title: "R&D Innovation Fund",
      description:
        "Rs. 100 crore fund for research, innovation, and patent support",
      category: "education",
      type: "scheme",
      monetaryValue: "Rs. 100 crore",
      estimatedAnnualCost: 100,
      isNew: true,
    },

    // ── Healthcare ──
    {
      id: "dmk-h1",
      title: "Makkalai Thedi Maruthuvam",
      description:
        "Mobile health clinics reaching every village for doorstep healthcare",
      category: "healthcare",
      type: "scheme",
      beneficiaries: "All rural residents",
      estimatedAnnualCost: 800,
      isNew: false,
    },
    {
      id: "dmk-h2",
      title: "District Hospital Diagnostic Labs",
      description: "Rs. 200 crore for new diagnostic labs in district hospitals",
      category: "healthcare",
      type: "infrastructure",
      monetaryValue: "Rs. 200 crore",
      estimatedAnnualCost: 200,
      isNew: true,
    },
    {
      id: "dmk-h3",
      title: "CM Health Insurance",
      description:
        "Comprehensive health insurance with free medicines and diagnostics at government hospitals",
      category: "healthcare",
      type: "scheme",
      beneficiaries: "All BPL families",
      estimatedAnnualCost: 2000,
      isNew: false,
    },

    // ── Agriculture ──
    {
      id: "dmk-a1",
      title: "Paddy Procurement Price Increase",
      description:
        "Paddy procurement at Rs. 131/kg regular, Rs. 156/kg fine variety",
      category: "agriculture",
      type: "scheme",
      monetaryValue: "Rs. 131-156/kg",
      beneficiaries: "All paddy farmers",
      estimatedAnnualCost: 3000,
      isNew: false,
    },
    {
      id: "dmk-a2",
      title: "Crop Insurance Increase",
      description:
        "Crop insurance coverage increased from Rs. 5 lakh to Rs. 10 lakh",
      category: "agriculture",
      type: "scheme",
      monetaryValue: "Rs. 10 lakh coverage",
      beneficiaries: "All insured farmers",
      estimatedAnnualCost: 1500,
      isNew: true,
    },
    {
      id: "dmk-a3",
      title: "Micro-Irrigation Expansion",
      description: "21 lakh hectares under micro-irrigation",
      category: "agriculture",
      type: "infrastructure",
      beneficiaries: "Farmers across 21L hectares",
      estimatedAnnualCost: 2000,
      isNew: false,
    },
    {
      id: "dmk-a4",
      title: "Natural & Organic Farming",
      description:
        "Organic farming to 40,000 hectares, natural farming to 1 lakh hectares in 5 years",
      category: "agriculture",
      type: "scheme",
      estimatedAnnualCost: 500,
      isNew: true,
    },

    // ── Women's Welfare ──
    {
      id: "dmk-wm1",
      title: "Women Business Loan Increase",
      description:
        "TABCEDCO loan limit increased from Rs. 15 lakh to Rs. 30 lakh for women entrepreneurs",
      category: "women",
      type: "scheme",
      monetaryValue: "Rs. 30 lakh limit",
      isNew: true,
    },
    {
      id: "dmk-wm2",
      title: "Women Startup Fund",
      description:
        "Rs. 3-15 lakh subsidy for 500 women-led startups over 5 years",
      category: "women",
      type: "scheme",
      monetaryValue: "Rs. 3-15 lakh/startup",
      beneficiaries: "500 women startups",
      estimatedAnnualCost: 50,
      isNew: true,
    },
    {
      id: "dmk-wm3",
      title: "Maternity Benefit Increase",
      description:
        "Maternity benefit increased from Rs. 1,000 to Rs. 1,500 for pregnant women",
      category: "women",
      type: "cash_transfer",
      monetaryValue: "Rs. 1,500",
      estimatedAnnualCost: 200,
      isNew: false,
    },

    // ── Infrastructure & Water ──
    {
      id: "dmk-i1",
      title: "Urban Water Supply Expansion",
      description: "New water supply schemes across urban areas",
      category: "infrastructure",
      type: "infrastructure",
      estimatedAnnualCost: 2000,
      isNew: true,
    },
    {
      id: "dmk-i2",
      title: "Lake Restoration Program",
      description: "20,000 water bodies to be restored in 5 years",
      category: "infrastructure",
      type: "infrastructure",
      estimatedAnnualCost: 200,
      isNew: true,
    },
    {
      id: "dmk-i3",
      title: "Chennai Flood Prevention",
      description: "Rs. 1,640 crore flood prevention works in Chennai",
      category: "infrastructure",
      type: "infrastructure",
      monetaryValue: "Rs. 1,640 crore",
      estimatedAnnualCost: 328,
      isNew: true,
    },
    {
      id: "dmk-i4",
      title: "Temple Restoration",
      description:
        "Renovation of 5,000+ temples plus 1,000 village temples with dedicated funding",
      category: "infrastructure",
      type: "infrastructure",
      estimatedAnnualCost: 1000,
      isNew: false,
    },
    {
      id: "dmk-i5",
      title: "Metro Rail Expansion",
      description:
        "Metro rail expansion to Coimbatore and Madurai beyond Chennai",
      category: "infrastructure",
      type: "infrastructure",
      estimatedAnnualCost: 5000,
      isNew: true,
    },

    // ── Employment ──
    {
      id: "dmk-em1",
      title: "50 Lakh New Jobs",
      description:
        "50 lakh new jobs through industrialization and manufacturing",
      category: "employment",
      type: "target",
      beneficiaries: "50 lakh people",
      isNew: true,
    },
    {
      id: "dmk-em2",
      title: "Rural Startups",
      description: "5,000 startups in rural areas in 5 years",
      category: "employment",
      type: "target",
      beneficiaries: "Rural entrepreneurs",
      estimatedAnnualCost: 200,
      isNew: true,
    },
    {
      id: "dmk-em3",
      title: "Handloom Sector Revival",
      description:
        "2 lakh new weavers, 50 clusters, 90% subsidy for 10,000 looms, Rs. 100 crore tech fund",
      category: "employment",
      type: "scheme",
      monetaryValue: "Rs. 100 crore tech fund",
      beneficiaries: "2 lakh weavers",
      estimatedAnnualCost: 500,
      isNew: true,
    },

    // ── Governance ──
    {
      id: "dmk-g1",
      title: "SC/ST/OBC Welfare Enhancement",
      description:
        "Rs. 1,000 crore Ayiothasda housing scheme, enhanced scholarships, and land allocation",
      category: "governance",
      type: "scheme",
      monetaryValue: "Rs. 1,000 crore",
      estimatedAnnualCost: 200,
      isNew: true,
    },
    {
      id: "dmk-g2",
      title: "Transgender Welfare",
      description:
        "District-level welfare committees, annual awards, helpline services",
      category: "governance",
      type: "scheme",
      isNew: true,
    },

    // ── Economy ──
    {
      id: "dmk-ec1",
      title: "Rs. 18 Lakh Crore FDI Target",
      description:
        "Attract Rs. 18 lakh crore FDI with industrial parks and export corridors",
      category: "economy",
      type: "target",
      monetaryValue: "Rs. 18 lakh crore FDI",
      isNew: true,
    },
    {
      id: "dmk-ec2",
      title: "Export Infrastructure Fund",
      description:
        "Rs. 250 crore dedicated fund, targeting Rs. 50,000 crore MSME exports",
      category: "economy",
      type: "scheme",
      monetaryValue: "Rs. 250 crore",
      estimatedAnnualCost: 250,
      isNew: true,
    },
    {
      id: "dmk-ec3",
      title: "Dairy Industry Modernization",
      description:
        "Rs. 1,000 crore dairy investment, milk export target Rs. 450 to Rs. 850 crore",
      category: "economy",
      type: "infrastructure",
      monetaryValue: "Rs. 1,000 crore",
      estimatedAnnualCost: 200,
      isNew: true,
    },
  ],

  AIADMK: [
    // ── Welfare & Cash Transfers ──
    {
      id: "admk-w1",
      title: "Rs. 2,000/Month Kula Vilakku Scheme",
      description:
        "Rs. 2,000 per month to female heads of ration card-holding households under Kula Vilakku Scheme",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 2,000/month",
      beneficiaries: "~2 crore ration card households",
      estimatedAnnualCost: 48000,
      isNew: true,
    },
    {
      id: "admk-w2",
      title: "Rs. 10,000 Household Relief",
      description:
        "One-time Rs. 10,000 per household to offset rising costs and inflation",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 10,000 (one-time)",
      beneficiaries: "~2 crore households",
      estimatedAnnualCost: 20000,
      isNew: true,
    },
    {
      id: "admk-w3",
      title: "Senior/Disability Pension Increase",
      description:
        "Pension for senior citizens, disabled, widows, leprosy patients increased from Rs. 1,200 to Rs. 2,000/month",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 2,000/month",
      beneficiaries: "All eligible pensioners",
      estimatedAnnualCost: 8000,
      isNew: false,
    },
    {
      id: "admk-w4",
      title: "Widow Assistance Increase",
      description:
        "Widow assistance increased from Rs. 8,000 to Rs. 12,000",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 12,000",
      beneficiaries: "Widows",
      estimatedAnnualCost: 500,
      isNew: false,
    },
    {
      id: "admk-w5",
      title: "Pongal Cash Bonus",
      description: "Rs. 1,000 cash bonus during Pongal festival to ration card holders",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 1,000",
      beneficiaries: "All ration card holders",
      estimatedAnnualCost: 2000,
      isNew: false,
    },
    {
      id: "admk-w6",
      title: "Senior Fisher Pension",
      description: "Rs. 2,500 monthly pension for fishers aged 65+",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 2,500/month",
      beneficiaries: "Senior fishers",
      estimatedAnnualCost: 300,
      isNew: true,
    },
    {
      id: "admk-w7",
      title: "Rs. 25 Lakh Fisher Widow Compensation",
      description:
        "Rs. 25 lakhs compensation for widows of fishers who die at sea",
      category: "welfare",
      type: "cash_transfer",
      monetaryValue: "Rs. 25 lakh",
      beneficiaries: "Fisher widows",
      estimatedAnnualCost: 50,
      isNew: true,
    },

    // ── Freebies ──
    {
      id: "admk-f1",
      title: "5 Lakh Free Two-Wheelers",
      description:
        "Free two-wheelers for women going to work, plus Rs. 25,000 loan subsidy",
      category: "freebies",
      type: "freebie",
      monetaryValue: "Rs. ~80,000/vehicle",
      beneficiaries: "5 lakh working women",
      estimatedAnnualCost: 4000,
      isNew: true,
    },
    {
      id: "admk-f2",
      title: "Free Refrigerators",
      description: "Free refrigerators for all rice ration card holders (~2.22 crore families)",
      category: "freebies",
      type: "freebie",
      beneficiaries: "Eligible households",
      estimatedAnnualCost: 1500,
      isNew: true,
    },
    {
      id: "admk-f4",
      title: "3 Kg Free Rice",
      description: "3 kg rice annually to poor families through PDS",
      category: "freebies",
      type: "freebie",
      beneficiaries: "All BPL families",
      estimatedAnnualCost: 500,
      isNew: false,
    },
    {
      id: "admk-f5",
      title: "Free Electricity Increase",
      description:
        "Free electricity: hand spinners 300→450 units, power spinners 1000→1400 units",
      category: "freebies",
      type: "freebie",
      beneficiaries: "Spinners/weavers",
      estimatedAnnualCost: 800,
      isNew: true,
    },
    {
      id: "admk-f6",
      title: "Rs. 75,000 Sewing Machine Subsidy",
      description:
        "Rs. 75,000 subsidy for purchasing new sewing machines with training",
      category: "freebies",
      type: "freebie",
      monetaryValue: "Rs. 75,000",
      beneficiaries: "Women tailors",
      estimatedAnnualCost: 300,
      isNew: true,
    },
    {
      id: "admk-f7",
      title: "Free Auto-Rickshaws",
      description: "Free replacement auto-rickshaws for elderly drivers",
      category: "freebies",
      type: "freebie",
      beneficiaries: "Elderly auto drivers",
      estimatedAnnualCost: 200,
      isNew: true,
    },

    // ── Education ──
    {
      id: "admk-e1",
      title: "Medical Seat Reservation Increase",
      description:
        "Government school students medical seat reservation increased from 7.5% to 10%",
      category: "education",
      type: "reform",
      isNew: true,
    },
    {
      id: "admk-e2",
      title: "STEM Learning Centers",
      description:
        "STEM learning centers in upper primary and secondary schools",
      category: "education",
      type: "infrastructure",
      estimatedAnnualCost: 300,
      isNew: true,
    },
    {
      id: "admk-e3",
      title: "International School Partnerships",
      description:
        "Partnerships with MIT, Harvard, 10 world-class AI institutes",
      category: "education",
      type: "scheme",
      isNew: true,
    },
    {
      id: "admk-e4",
      title: "College Student Stipends",
      description:
        "Rs. 2,000/month for diploma students, Rs. 1,000/month for +2 students",
      category: "education",
      type: "cash_transfer",
      monetaryValue: "Rs. 1,000-2,000/month",
      beneficiaries: "College students",
      estimatedAnnualCost: 1000,
      isNew: true,
    },

    // ── Healthcare ──
    {
      id: "admk-h1",
      title: "2,000 Amma Mini Clinics",
      description:
        "Reopen 2,000 Amma Mini Clinics across the state",
      category: "healthcare",
      type: "infrastructure",
      estimatedAnnualCost: 3000,
      isNew: true,
    },
    {
      id: "admk-h2",
      title: "Cashless Healthcare for BPL",
      description:
        "Free cashless treatment at government hospitals for all BPL families",
      category: "healthcare",
      type: "scheme",
      beneficiaries: "All BPL families",
      estimatedAnnualCost: 2000,
      isNew: true,
    },
    {
      id: "admk-h3",
      title: "Free IVF Treatment",
      description: "Fully subsidized IVF treatment at government facilities",
      category: "healthcare",
      type: "scheme",
      estimatedAnnualCost: 200,
      isNew: true,
    },
    {
      id: "admk-h4",
      title: "Cancer Treatment in All Districts",
      description:
        "Linear Accelerator machines for cancer treatment in all districts",
      category: "healthcare",
      type: "infrastructure",
      estimatedAnnualCost: 1000,
      isNew: true,
    },
    {
      id: "admk-h5",
      title: "Child Welfare Increase",
      description:
        "Child protective scheme increased from Rs. 50,000 to Rs. 1,00,000 for first delivery",
      category: "healthcare",
      type: "cash_transfer",
      monetaryValue: "Rs. 1,00,000",
      estimatedAnnualCost: 500,
      isNew: false,
    },

    // ── Agriculture ──
    {
      id: "admk-a1",
      title: "Rice Procurement Price Fix",
      description: "Fixed rice procurement at Rs. 3,500 per unit",
      category: "agriculture",
      type: "scheme",
      monetaryValue: "Rs. 3,500/unit",
      estimatedAnnualCost: 2000,
      isNew: true,
    },
    {
      id: "admk-a2",
      title: "Cotton Fair Price",
      description: "Cotton FRP fixed at Rs. 4,500 per unit",
      category: "agriculture",
      type: "scheme",
      monetaryValue: "Rs. 4,500/unit",
      estimatedAnnualCost: 800,
      isNew: true,
    },
    {
      id: "admk-a3",
      title: "GST Reduction for Agri Equipment",
      description:
        "Proposal to reduce GST on agricultural equipment from 18% to 5%",
      category: "agriculture",
      type: "reform",
      isNew: true,
    },

    // ── Women's Welfare ──
    {
      id: "admk-wm1",
      title: "Rs. 25,000 + Free Two-Wheeler",
      description:
        "Rs. 25,000 housing/vehicle subsidy plus free two-wheeler for working women",
      category: "women",
      type: "freebie",
      monetaryValue: "Rs. 25,000 + vehicle",
      beneficiaries: "Working women",
      estimatedAnnualCost: 4000,
      isNew: true,
    },

    // ── Infrastructure ──
    {
      id: "admk-i1",
      title: "150-Day Work Guarantee",
      description:
        "MGNREGA expanded from 100 to 150 days of guaranteed work",
      category: "infrastructure",
      type: "scheme",
      beneficiaries: "Rural workers",
      estimatedAnnualCost: 5000,
      isNew: true,
    },
    {
      id: "admk-i2",
      title: "Mega Irrigation Projects",
      description:
        "Major water projects including desalination plants, inter-basin transfers, underground water mapping",
      category: "infrastructure",
      type: "infrastructure",
      estimatedAnnualCost: 3000,
      isNew: true,
    },
    {
      id: "admk-i3",
      title: "Free Housing for Homeless",
      description:
        "Makka Aiyam Scheme — free houses for homeless families in rural and urban areas",
      category: "infrastructure",
      type: "freebie",
      beneficiaries: "Homeless families",
      estimatedAnnualCost: 2000,
      isNew: true,
    },

    // ── Employment ──
    {
      id: "admk-em1",
      title: "Rs. 10 Lakh MSME Subsidy",
      description:
        "Rs. 10 lakh subsidy per person for small business with 5-year payment terms",
      category: "employment",
      type: "scheme",
      monetaryValue: "Rs. 10 lakh/person",
      estimatedAnnualCost: 2000,
      isNew: true,
    },
    {
      id: "admk-em2",
      title: "Fisher Monthly Salary Increase",
      description:
        "Rs. 500 monthly salary increase for fishers plus Rs. 4,000/month for fish export",
      category: "employment",
      type: "cash_transfer",
      monetaryValue: "Rs. 500-4,000/month",
      beneficiaries: "Fishers",
      estimatedAnnualCost: 600,
      isNew: true,
    },

    // ── Governance ──
    {
      id: "admk-g1",
      title: "More State Autonomy",
      description:
        "Push for federal system with increased state fund allocation and 12th Finance Commission recommendations",
      category: "governance",
      type: "reform",
      isNew: true,
    },
    {
      id: "admk-g2",
      title: "Anti-Corruption Monitoring",
      description:
        "Online public grievance system, corruption monitoring, official accountability",
      category: "governance",
      type: "reform",
      isNew: true,
    },
    {
      id: "admk-g3",
      title: "CCTV Coverage Expansion",
      description: "CCTV coverage expansion in all cities for women's safety",
      category: "governance",
      type: "infrastructure",
      estimatedAnnualCost: 500,
      isNew: true,
    },

    // ── Economy ──
    {
      id: "admk-ec1",
      title: "One Trillion Dollar Economy",
      description:
        "Target to make Tamil Nadu a one trillion dollar economy with export corridors and business corridors",
      category: "economy",
      type: "target",
      isNew: true,
    },
    {
      id: "admk-ec2",
      title: "Solar & Renewable Energy",
      description:
        "Major solar power expansion and renewable energy targets across the state",
      category: "economy",
      type: "infrastructure",
      estimatedAnnualCost: 2000,
      isNew: true,
    },
  ],

  NTK: [
    // ── Anti-Freebie Stance (Core Philosophy) ──
    {
      id: "ntk-af1",
      title: "ZERO Freebies Policy",
      description:
        "Explicitly rejects freebie culture. Will not give mixers, grinders, cash handouts. Believes freebies create dependency and push the state into debt.",
      category: "welfare",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-af2",
      title: "Real Welfare = Education + Healthcare + Jobs",
      description:
        "Redefines welfare: proper education, access to medicine, quality public services, and dignified employment — not consumer goods.",
      category: "welfare",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-af3",
      title: "75:25 Revenue Distribution",
      description:
        "75% of tax revenue to states, 25% to center. Would dramatically increase TN's budget for real development.",
      category: "welfare",
      type: "reform",
      isNew: true,
    },

    // ── Education (Chapter 34 — 25+ pages of detailed policy) ──
    {
      id: "ntk-e1",
      title: "FREE Education — Nursery to Research",
      description:
        "Education from nursery to research level will be completely free and equal for all. Increase state education budget significantly.",
      category: "education",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-e2",
      title: "Transform Govt Schools to Best Schools",
      description:
        "Improve government school quality so parents CHOOSE them over private schools. Better infrastructure, trained teachers, proper monitoring. 37.5 lakh students currently in govt schools.",
      category: "education",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-e3",
      title: "Tamil Medium = Govt Job Priority",
      description:
        "Tamil medium students get priority in government jobs for 20 years. CBSE schools must teach Tamil compulsorily. Mother tongue education model (Japan/Finland/Germany).",
      category: "education",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-e4",
      title: "Green School Campuses",
      description:
        "Mandatory playgrounds, sports facilities, gardens in every school. Eco-friendly buildings. No school without green space.",
      category: "education",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-e5",
      title: "Exam-Free Holistic Assessment",
      description:
        "Reduce exam pressure. Holistic assessment of students. Individual talent identification by teachers. Internship-integrated schooling.",
      category: "education",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-e6",
      title: "Knowledge Gardens (Arivu Solai)",
      description:
        "Play-based, activity-based learning centers for children. No rote learning — creativity and exploration focused.",
      category: "education",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-e7",
      title: "Social Justice Education",
      description:
        "Education on social justice, equality, anti-caste discrimination. Integration of traditional Tamil knowledge systems.",
      category: "education",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-e8",
      title: "Vocational Training in Every Block",
      description:
        "Skill Centers, IT training, and startup incubation in every block for youth employment.",
      category: "education",
      type: "infrastructure",
      isNew: true,
    },

    // ── Healthcare (Chapter 7 — 18 pages, most detailed of any party) ──
    {
      id: "ntk-h1",
      title: "Healthcare is a RIGHT",
      description:
        "Healthcare is people's fundamental right. Government's duty to provide it. All medical education in Tamil.",
      category: "healthcare",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-h2",
      title: "Primary Health Center per 10,000 People",
      description:
        "One primary health center for every 10,000 people with doctor, nurse, ECG, basic tests. Special hospital every 20 km.",
      category: "healthcare",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-h3",
      title: "Medical College in Every District",
      description:
        "Expand from 42 medical colleges. Super specialty hospital in every district. 24-hour OPD in all govt hospitals.",
      category: "healthcare",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-h4",
      title: "Govt Hospitals = Private Quality",
      description:
        "Upgrade govt hospitals with IAS-level management. Fix infrastructure, staffing, equipment. Match private hospital standards.",
      category: "healthcare",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-h5",
      title: "Separate Siddha Medicine Ministry",
      description:
        "Siddha NOT under AYUSH — separate ministry. 15 new Siddha medical colleges. 10 research centers + 1 international center.",
      category: "healthcare",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-h6",
      title: "TN Manufactures Own Medical Equipment",
      description:
        "State to manufacture stents, implants, titanium plates, medical devices. End dependence on imports and corporate pricing.",
      category: "healthcare",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-h7",
      title: "Digital Health Card + Telemedicine",
      description:
        "Every citizen gets digital health card with full history. Telemedicine connects remote areas to specialists. Transparent procurement.",
      category: "healthcare",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-h8",
      title: "Mobile Elder Care + Dental + Ambulances",
      description:
        "Mobile medical units for elderly 24/7. Dental hospital every district. One ambulance per primary health center. Stem cell centers.",
      category: "healthcare",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-h9",
      title: "Drug & Alcohol Eradication",
      description:
        "Complete eradication — not just prohibition. Address root causes, rehabilitation, prevention. Dedicated Chapter 9.",
      category: "healthcare",
      type: "reform",
      isNew: true,
    },

    // ── Agriculture (Chapter 14 — Farmer Welfare) ──
    {
      id: "ntk-a1",
      title: "Farmer Price Guarantee",
      description:
        "Farmers should set their own prices. Government to guarantee minimum support that covers cost of production + profit.",
      category: "agriculture",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-a2",
      title: "Traditional Agriculture Revival",
      description:
        "Restore 17 traditional rainfed crop systems, 154 millet varieties, heirloom seed preservation across 34 traditional districts",
      category: "agriculture",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-a3",
      title: "Cold Storage in Every District",
      description:
        "Cold storage facilities in every district to prevent farmer losses from perishable goods",
      category: "agriculture",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-a4",
      title: "Natural Farming for Poison-Free Food",
      description:
        "Promote natural/organic farming for poison-free food production. Farming declared as 'national occupation'.",
      category: "agriculture",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-a5",
      title: "2,000 Village Tanks Restored",
      description:
        "Repair and maintain 2,000 traditional village tanks for rainwater harvesting and irrigation",
      category: "agriculture",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-a6",
      title: "261.70 TMC Agricultural Water",
      description:
        "261.70 TMC water specifically allocated for farming irrigation as a guaranteed resource",
      category: "agriculture",
      type: "infrastructure",
      isNew: true,
    },

    // ── Women (Chapter 10) ──
    {
      id: "ntk-wm1",
      title: "50-50 Gender Representation",
      description:
        "117 men, 117 women candidates. Highest % of women candidates among all parties. Equal representation in practice.",
      category: "women",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-wm2",
      title: "Women's Economic Self-Reliance",
      description:
        "Government procurement from women-led enterprises. Economic independence through skills and business, not cash handouts.",
      category: "women",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-wm3",
      title: "End Dowry, Violence, Harassment",
      description:
        "Strict anti-dowry enforcement. Address acid attacks, domestic violence. Rehabilitation centers for survivors.",
      category: "women",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-wm4",
      title: "Women in Every Level of Governance",
      description:
        "Equal participation in all governance and decision-making. 'No women's liberation = no land's liberation.'",
      category: "women",
      type: "reform",
      isNew: true,
    },

    // ── Agriculture — Fisher Welfare (Chapter 15) ──
    {
      id: "ntk-a7",
      title: "Fisher Welfare — 14 Coastal Districts",
      description:
        "Dedicated policy for 608 fishing villages. 12 fishing harbors. Fish processing factories. Fair procurement prices.",
      category: "agriculture",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-a8",
      title: "Fuel at Production Cost for Fishers",
      description:
        "Fishing boat fuel at production cost (not market price). Salt industry development. Small fisher protection.",
      category: "agriculture",
      type: "scheme",
      isNew: true,
    },

    // ── Infrastructure & Water (Chapters 4, 5) ──
    {
      id: "ntk-i1",
      title: "5 Capital Cities",
      description:
        "Trichy (Admin), Chennai (Tech), Coimbatore (Industrial), Madurai (Cultural), Kanyakumari (Philosophical) — decentralize development",
      category: "infrastructure",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-i2",
      title: "692.78 TMC Water Management",
      description:
        "Comprehensive 30-year water plan. 46L/person/day by 2030, 96L by 2050 as a fundamental right.",
      category: "infrastructure",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-i3",
      title: "Anti-Sand Mafia Action",
      description:
        "Crack down on illegal sand mining (sand mafia) that destroys riverbeds and groundwater. Protect natural resources.",
      category: "infrastructure",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-i4",
      title: "Port & Maritime Development",
      description:
        "Develop ports and coastal infrastructure for Tamil Nadu's own trade — reduce dependence on other states",
      category: "infrastructure",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-i5",
      title: "Oppose EIA 2020",
      description:
        "Oppose draft Environmental Impact Assessment 2020 notification that dilutes environmental protections and favors corporations.",
      category: "infrastructure",
      type: "reform",
      isNew: true,
    },

    // ── Infrastructure — Transport (Chapter 35) ──
    {
      id: "ntk-i6",
      title: "Transport Safety Overhaul",
      description:
        "TN has highest accident rate — 67,000+ accidents in 2024. Replace 60-year-old buses. International safety standards. Worker safety.",
      category: "infrastructure",
      type: "reform",
      isNew: true,
    },

    // ── Employment (Chapter 38) ──
    {
      id: "ntk-em1",
      title: "Land & Resource-Based Industries",
      description:
        "Build industries based on Tamil Nadu's own land, water, minerals — not dependent on foreign companies. Create local jobs.",
      category: "employment",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-em2",
      title: "85% Local Employment",
      description:
        "85% of jobs in Tamil Nadu must go to Tamils. 15% open to others. Enforce local employment guarantee.",
      category: "employment",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-em3",
      title: "Youth Skill Centers & Startups",
      description:
        "IT/Skill Centers, startup incubation in every district. Train youth for modern jobs instead of giving handouts.",
      category: "employment",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-em4",
      title: "Cooperative Enterprise Model",
      description:
        "Government partners with entrepreneurs as stakeholder (like Denmark model). Agro-processing units for value addition.",
      category: "employment",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-em5",
      title: "Handloom, Khadi, Cottage Industries",
      description:
        "Chapter 26: Dedicated policy for handloom, khadi, and cottage industries — local manufacturing over imports",
      category: "employment",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-em6",
      title: "Gig Workers & Migrant Labor Rights",
      description:
        "Welfare for food delivery, ride-share gig workers. Inner Line Permit for migrant laborers. Dormitory housing. Rights protection.",
      category: "employment",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-em7",
      title: "Trader & Street Vendor Welfare",
      description:
        "Trader welfare board. Reduced fees. Street vendor protection. Local production priority. Awards for excellence.",
      category: "employment",
      type: "scheme",
      isNew: true,
    },

    // ── Governance (Chapters 2, 3, 19, 27) ──
    {
      id: "ntk-g1",
      title: "Anti-Corruption Governance",
      description:
        "Transparent administration (Chapter 27). Zero tolerance for corruption. Clean candidates with no criminal records.",
      category: "governance",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-g2",
      title: "True Federal Structure",
      description:
        "75:25 revenue sharing. State autonomy over roads, water, local governance. Two-way power distribution.",
      category: "governance",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-g3",
      title: "SC/ST in General Constituencies",
      description:
        "Field SC/ST candidates in general (non-reserved) seats — social representation beyond reservation.",
      category: "governance",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-g4",
      title: "Police Reform — Serve People, Not Politicians",
      description:
        "Police exist to PREVENT crime, not just catch criminals. 8-hour shifts. Mental health counseling. More recruitment. End custodial deaths.",
      category: "governance",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-g5",
      title: "Municipal Decentralization",
      description:
        "Empower local bodies with tax management and governance autonomy. Power to the people.",
      category: "governance",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-g6",
      title: "Justice System Reform",
      description:
        "Chapter 46: Reform judiciary for faster justice. Protect rights of marginalized communities.",
      category: "governance",
      type: "reform",
      isNew: true,
    },

    // ── Economy (Chapters 36, 37) ──
    {
      id: "ntk-ec1",
      title: "Self-Reliant Green Economy",
      description:
        "Not dependent on FDI or corporates. Build economy on Tamil Nadu's own resources — land, water, minerals, agriculture.",
      category: "economy",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-ec2",
      title: "Palm Tree (Palmyra) Economy",
      description:
        "TN has 5.10 crore palmyra trees (59% of India's). Revival plan: food, beverages, fiber, construction. Annual Palm Fest.",
      category: "economy",
      type: "scheme",
      beneficiaries: "Rural communities",
      isNew: true,
    },
    {
      id: "ntk-ec3",
      title: "Milk & Dairy Economy",
      description:
        "Livestock support: cows, goats, sheep, poultry. Dairy cooperatives. Cold storage. Dairy as economic backbone.",
      category: "economy",
      type: "scheme",
      isNew: true,
    },
    {
      id: "ntk-ec4",
      title: "Zero-Waste Industrial Ecosystem",
      description:
        "Cycling Parks: industrial waste from one unit becomes raw material for another. Cuba/Denmark/Iceland economic models.",
      category: "economy",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-ec5",
      title: "Mineral & Mining Protection",
      description:
        "200+ minerals in TN. 79% of India's garnet produced here. Stop illegal mining (34,000 tonnes of beach minerals stolen/year). Anti-sand mafia enforcement.",
      category: "economy",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-ec6",
      title: "Alternative Energy Growth",
      description:
        "Chapter 41: Geothermal (Iceland model), solar, wind energy. Reduce fossil fuel dependency. Sustainable energy systems.",
      category: "economy",
      type: "infrastructure",
      isNew: true,
    },
    {
      id: "ntk-ec7",
      title: "Climate Action & Forest Protection",
      description:
        "Address flooding, cyclones, drought specific to TN. One tree per family per year. Every student plants one tree per week. Ban deforestation.",
      category: "economy",
      type: "reform",
      isNew: true,
    },
    {
      id: "ntk-ec8",
      title: "Animal Welfare & Eco-Tourism",
      description:
        "Ban circus animals. Reform zoos to biological parks (no cages). Stray animal welfare. Eco-tourism over exploitative tourism.",
      category: "economy",
      type: "reform",
      isNew: true,
    },
  ],
};
