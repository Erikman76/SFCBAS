import { CenterInfo, ServiceDetail, StateStandardSection, IntakeStep, EligibilityQuestion } from '../types';

export const CENTER_INFO: CenterInfo = {
  name: "San Francisco CBAS",
  subtitle: "Adult Day Health Center",
  tagline: "Licensed Community-Based Adult Services Providing Medical, Rehabilitation, and Social Care to Help Seniors Live Safely at Home",
  address: "1550 Steiner St",
  cityStateZip: "San Francisco, CA 94115",
  neighborhood: "Western Addition / Pacific Heights",
  phone: "415-963-4802",
  fax: "415-839-9564",
  email: "info@sanfranciscocbas.com",
  licenseNumber: "CDPH License #550002811",
  operatingHours: "Monday – Friday: 8:00 AM – 4:30 PM",
  cbasCode: "California Code of Regulations Division 5"
};

export const CORE_SERVICES: ServiceDetail[] = [
  {
    id: "nursing-care",
    title: "Professional Skilled Nursing Care",
    category: "medical",
    iconName: "Stethoscope",
    regRef: "California Health Standard § 78339 - Nursing Services",
    summary: "Continuous health monitoring, medication administration, chronic condition management, and medical assessment by licensed Registered Nurses (RNs) and LVNs.",
    details: [
      "Daily health status checks (blood pressure, blood glucose, oxygen, vitals)",
      "Medication administration, monitoring, and prescription management",
      "Wound care, diabetic care, catheter care, and specialized medical treatments",
      "Physician liaison, medical appointment coordination, and lab tracking",
      "Emergency medical response and chronic disease education for participants & caregivers"
    ],
    staffing: "Full-Time Registered Nurses (RN) and Licensed Vocational Nurses (LVN)",
    benefitForSeniors: "Prevents acute hospital visits and emergency room admissions through early clinical intervention."
  },
  {
    id: "physical-occupational-therapy",
    title: "Physical, Occupational & Speech Rehabilitation",
    category: "rehabilitation",
    iconName: "Activity",
    regRef: "California Health Standard § 78341 - Physical & Occupational Therapy",
    summary: "Individualized restorative and maintenance therapy programs prescribed by physicians to maintain physical mobility, balance, and daily function.",
    details: [
      "Comprehensive mobility, gait, and transfer evaluations",
      "Targeted muscle strengthening, flexibility, and endurance exercises",
      "Fall prevention training, balance enhancement, and adaptive equipment fitting",
      "Occupational therapy for independent Activities of Daily Living (ADLs)",
      "Speech-language therapy for swallowing difficulties (dysphagia) and communication"
    ],
    staffing: "Licensed Physical Therapists (PT), Occupational Therapists (OT), and Therapy Aides",
    benefitForSeniors: "Helps participants retain maximum physical independence and safely navigate their home environment."
  },
  {
    id: "medical-social-services",
    title: "Medical Social Services & Family Support",
    category: "social",
    iconName: "HeartHandshake",
    regRef: "California Health Standard § 78335 - Social Services",
    summary: "Professional psychosocial assessments, counseling, community resource connections, and caregiver respite planning by Licensed Social Workers.",
    details: [
      "Individual and family mental health assessment and supportive counseling",
      "Assistance with Medi-Cal recertification, IHSS, housing, and utility assistance",
      "Caregiver caregiver burden support groups, stress management, and respite planning",
      "Crisis intervention, elder abuse prevention, and advocacy",
      "Advance Health Care Directive guidance and end-of-life planning assistance"
    ],
    staffing: "Master's Level Social Workers (MSW) & Licensed Clinical Social Workers (LCSW)",
    benefitForSeniors: "Provides a compassionate safety net and eliminates bureaucratic barriers to community support."
  },
  {
    id: "personal-care-adl",
    title: "Personal Care & Daily Living Assistance",
    category: "support",
    iconName: "UserCheck",
    regRef: "California Health Standard § 78345 - Personal Care Services",
    summary: "Dignified, hands-on personal care assistance with essential activities of daily living provided by compassionate care aides.",
    details: [
      "Assistance with restroom use, incontinence care, and personal hygiene",
      "Grooming, handwashing, and clothing assistance",
      "Transfers between wheelchair, chair, and standing positions",
      "Supervised ambulation throughout the center",
      "Nutritious mealtime assistance and encouragement"
    ],
    staffing: "Certified Nursing Assistants (CNA) & Personal Care Program Aides",
    benefitForSeniors: "Protects dignity while ensuring safety and comfort throughout the day."
  },
  {
    id: "dietary-nutrition",
    title: "Nutritious Hot Meals & Dietary Counseling",
    category: "nutrition",
    iconName: "Utensils",
    regRef: "California Health Standard § 78343 - Dietary Services",
    summary: "Hot, nutritionally balanced lunches and therapeutic morning/afternoon snacks planned by a Registered Dietitian to meet individual medical needs.",
    details: [
      "Registered Dietitian nutritional risk assessment and individualized meal plans",
      "Specialized therapeutic diets: Diabetic, Low-Sodium, Renal, Cardiac, Pureed, Soft",
      "Culturally tailored menus reflecting San Francisco's diverse senior community",
      "Hydration monitoring and supplemental nutrition shakes when prescribed",
      "Nutrition education for diabetes control and hypertension management"
    ],
    staffing: "Registered Dietitian (RD) & Certified Food Service Personnel",
    benefitForSeniors: "Ensures essential daily caloric and nutritional requirements are met in a warm social setting."
  },
  {
    id: "therapeutic-activities",
    title: "Therapeutic Activities & Social Engagement",
    category: "social",
    iconName: "Smile",
    regRef: "California Health Standard § 78333 - Activity Program Services",
    summary: "Stimulating group and individual activities designed to enhance cognitive function, reduce isolation, and foster joyful social connections.",
    details: [
      "Cognitive brain exercises, memory trivia, and current events discussions",
      "Creative expressive arts, painting, crafts, and music therapy",
      "Seated chair tai-chi, gentle yoga, balloon volleyball, and rhythm games",
      "Multicultural festival celebrations, birthday parties, and live musical performances",
      "Gardening club, board games, and quiet reading areas"
    ],
    staffing: "Certified Activity Director & Recreation Coordinators",
    benefitForSeniors: "Combat loneliness and depression while stimulating cognitive vitality."
  },
  {
    id: "door-to-door-transportation",
    title: "Door-to-Door Transportation Services",
    category: "support",
    iconName: "Bus",
    regRef: "California Health Standard § 78347 - Transportation Services",
    summary: "Safe, wheelchair-accessible van transportation directly between the participant's home in San Francisco and the CBAS center.",
    details: [
      "Door-to-door pickup and drop-off with driver assistance",
      "Hydraulic wheelchair lifts and secure tie-down systems",
      "Escort assistance from home entrance into van and center",
      "Trained CPR/First-Aid certified drivers knowledgeable in senior care",
      "Daily route communication with family caregivers"
    ],
    staffing: "Professional Van Drivers & Transportation Escorts",
    benefitForSeniors: "Removes transit barriers, making center attendance stress-free for families."
  }
];

export const STATE_STANDARD_SECTIONS: StateStandardSection[] = [
  {
    id: "mdat-team",
    codeRef: "California Health Standard § 78331",
    title: "Multidisciplinary Assessment Team (MDAT)",
    summary: "State health regulations require every CBAS participant to be evaluated by a comprehensive team of medical professionals prior to enrollment.",
    requirements: [
      "Assessment by a California-licensed Physician",
      "Clinical evaluation by a Registered Nurse (RN)",
      "Psychosocial evaluation by a Master of Social Work (MSW)",
      "Physical and Occupational Therapy functional assessment",
      "Dietary risk assessment by a Registered Dietitian",
      "Activity preference assessment by a Certified Activity Director"
    ],
    complianceHighlight: "100% compliant with mandatory initial and semi-annual re-evaluations."
  },
  {
    id: "ipc-plan",
    codeRef: "California Health Standard § 78337",
    title: "Individual Plan of Care (IPC)",
    summary: "Every participant must have an individualized care plan stating specific health goals, required service hours, and clinical intervention protocols.",
    requirements: [
      "Detailed health, functional, and psychological goals updated every 6 months",
      "Specification of nursing treatments, therapy sessions, and meal requirements",
      "Approval by the center Medical Director and participant's attending physician",
      "Direct authorization by Medi-Cal Managed Care Plans (e.g., SFHP, Anthem)",
      "Regular progress notes and family care plan conferences"
    ],
    complianceHighlight: "Guarantees person-centered clinical care tailored to unique medical needs."
  },
  {
    id: "staffing-ratios",
    codeRef: "California Health Standard § 78311 & 78313",
    title: "Mandatory Staff-to-Participant Ratios",
    summary: "Strict California Department of Public Health (CDPH) regulations mandate maximum staffing ratios to ensure safety and quality care.",
    requirements: [
      "At least 1 Registered Nurse on duty at all times during operating hours",
      "Minimum 1 staff member for every 5 participants on site",
      "Dedicated Social Worker ratio based on total daily census",
      "Continuous CPR and First Aid certified staff on floor",
      "Background checks and fingerprinting (CDPH & DOJ clearance) for all personnel"
    ],
    complianceHighlight: "Exceeds state minimum ratios with dedicated nursing and aide support."
  },
  {
    id: "safety-health-sanitation",
    codeRef: "California Health Standard § 78343 & 78351",
    title: "Facility Safety, Health & Sanitation Standards",
    summary: "Rigorous environmental, infection control, and emergency safety guidelines enforced by state regulators.",
    requirements: [
      "Fully ADA-compliant, barrier-free, single-story layout with handrails",
      "Emergency disaster plan, fire drills, and backup power protocols",
      "Strict medication storage, double-locked narcotic security, and MAR logs",
      "Sanitary commercial kitchen inspected regularly by SF Dept of Public Health",
      "Daily sanitization of equipment, treatment tables, and common areas"
    ],
    complianceHighlight: "Inspected annually by CDPH Licensing and Certification Division."
  },
  {
    id: "participant-rights",
    codeRef: "California Health Standard § 78327",
    title: "Participant Rights & Formal Grievance Rights",
    summary: "Full protection of civil rights, personal dignity, privacy, and freedom of choice guaranteed under state regulations.",
    requirements: [
      "Right to be treated with dignity, respect, and consideration",
      "Right to refuse specific treatments or activities without penalty",
      "Confidentiality of all medical and personal records (HIPAA compliance)",
      "Access to clear formal grievance procedure with state ombudsman contact details",
      "No discrimination based on race, religion, ethnicity, gender, or sexual orientation"
    ],
    complianceHighlight: "Participant Rights posters displayed prominently in English, Spanish, and Chinese."
  }
];

export const INTAKE_STEPS: IntakeStep[] = [
  {
    stepNumber: 1,
    title: "Initial Inquiry & Screening",
    subtitle: "Contact Us by Phone or Online Form",
    description: "Reach out to our friendly intake coordinators. We will gather basic health background, Medi-Cal coverage details, and immediate care needs.",
    responsibleParty: "Intake Coordinator & Family Caregiver",
    estimatedTimeframe: "15–30 Minutes",
    checklistItems: [
      "Have Medi-Cal card (SFHP, Anthem, or FFS) ready",
      "List primary health conditions and medications",
      "Identify key care goals (e.g. nursing supervision, therapy, socialization)"
    ]
  },
  {
    stepNumber: 2,
    title: "Multidisciplinary Assessment (MDAT)",
    subtitle: "Comprehensive In-Person Evaluation",
    description: "Visit San Francisco CBAS (or schedule a home assessment). Our RN, Social Worker, Physical Therapist, and Dietitian complete state clinical evaluations.",
    responsibleParty: "CBAS MDAT Clinical Team",
    estimatedTimeframe: "1–2 Hours at Center",
    checklistItems: [
      "Health history assessment by Registered Nurse",
      "Functional mobility check by Physical Therapist",
      "Psychosocial interview with Social Worker"
    ]
  },
  {
    stepNumber: 3,
    title: "Physician Order & Care Plan (IPC)",
    subtitle: "Doctor Approval & IPC Formulation",
    description: "Our team collaborates with the participant's primary care physician (PCP) to secure signed medical orders and finalize the Individual Plan of Care.",
    responsibleParty: "Primary Care Physician & Medical Director",
    estimatedTimeframe: "3–5 Business Days",
    checklistItems: [
      "Signed CBAS Health History & Physical Form from PCP",
      "Prescribed attendance days (e.g. 3 to 5 days/week)",
      "Medication orders and diet prescriptions"
    ]
  },
  {
    stepNumber: 4,
    title: "Managed Care Plan (MCP) Authorization",
    subtitle: "Medi-Cal Approval Submission",
    description: "We submit the completed assessment packet and IPC to San Francisco Health Plan, Anthem Blue Cross, or CalOptima for formal TAR/authorization approval.",
    responsibleParty: "CBAS Authorization Specialist & Health Plan",
    estimatedTimeframe: "5–7 Business Days",
    checklistItems: [
      "Authorization tracking and plan confirmation",
      "100% Medi-Cal coverage verification with zero out-of-pocket cost",
      "Confirmation of approved days per week"
    ]
  },
  {
    stepNumber: 5,
    title: "Enrollment & First Day Welcome!",
    subtitle: "Transportation Setup & Orientation",
    description: "We schedule your door-to-door van transportation, prepare your dietary plan, and warmly welcome you to San Francisco CBAS!",
    responsibleParty: "Transportation Escort & Care Team",
    estimatedTimeframe: "Day 1 Departure",
    checklistItems: [
      "Van driver pickup window confirmed",
      "Personal care & dietary profile set",
      "Welcome orientation with fellow participants"
    ]
  }
];

export const ELIGIBILITY_QUESTIONS: EligibilityQuestion[] = [
  {
    id: "age_residence",
    question: "Is the participant 18 years of age or older and residing in San Francisco County?",
    helpText: "CBAS serves adults aged 18+ who reside in San Francisco or neighboring accessible transit zones.",
    options: [
      { label: "Yes, 18+ and living in San Francisco", points: 2 },
      { label: "Living in S.F. Bay Area (Need transport check)", points: 1 },
      { label: "Under 18 or living outside Bay Area", points: 0, explanation: "CBAS programs in California serve adults 18 and older." }
    ]
  },
  {
    id: "medical_status",
    question: "Does the individual have active Medi-Cal (San Francisco Health Plan, Anthem Blue Cross, or Medi-Medi)?",
    helpText: "CBAS services are 100% covered by Medi-Cal Managed Care Plans with no copay or out-of-pocket expense for qualified members.",
    options: [
      { label: "Yes, Full-Scope Medi-Cal (SFHP or Anthem)", points: 3 },
      { label: "Pending Medi-Cal / Dual Medicare & Medi-Cal", points: 2 },
      { label: "Private Pay / Kaiser / Unsure of Medi-Cal status", points: 1, explanation: "Our social workers can assist with Medi-Cal application!" }
    ]
  },
  {
    id: "health_needs",
    question: "Which medical or functional needs apply to the individual? (Select primary issue)",
    helpText: "CBAS requires a medical or cognitive need that places the person at risk of nursing home placement without day support.",
    options: [
      { label: "Chronic medical conditions (Diabetes, Heart, Stroke, Parkinson's, Hypertension)", points: 3 },
      { label: "Cognitive impairment (Alzheimer's, Dementia, Memory Loss, Traumatic Brain Injury)", points: 3 },
      { label: "Physical disability requiring therapy, transfer help, or wheelchair mobility", points: 3 },
      { label: "Mental health needs, depression, severe isolation, or social anxiety", points: 2 },
      { label: "Fully independent with no health or mobility issues", points: 0, explanation: "CBAS requires at least one health or care supervision need." }
    ]
  },
  {
    id: "adl_assistance",
    question: "Does the individual need help or supervision with daily tasks (bathing, grooming, meals, walking, medication)?",
    helpText: "Need for assistance with Activities of Daily Living (ADLs) or Instrumental ADLs is a core CBAS eligibility factor.",
    options: [
      { label: "Needs help with 2 or more daily activities or medications", points: 3 },
      { label: "Needs occasional supervision or physical therapy", points: 2 },
      { label: "Completely independent in all activities", points: 1 }
    ]
  }
];

export const SAMPLE_DAILY_SCHEDULE = [
  { time: "8:00 AM – 9:15 AM", title: "Arrival & Morning Health Check", description: "Door-to-door van arrival. Nurses measure vitals, check blood pressure, and welcome participants.", icon: "Sun" },
  { time: "9:15 AM – 10:00 AM", title: "Nutritious Breakfast & Tea", description: "Hot breakfast, fresh fruit, herbal tea, and social catch-up with friends in the dining room.", icon: "Coffee" },
  { time: "10:00 AM – 11:30 AM", title: "Physical Therapy & Nursing Care", description: "Individual PT/OT sessions, mobility exercises, medication administration, and wound care.", icon: "Activity" },
  { time: "11:30 AM – 12:15 PM", title: "Gentle Exercise & Brain Fitness", description: "Seated chair yoga, balloon volleyball, tai chi, memory trivia, and current events discussion.", icon: "Smile" },
  { time: "12:15 PM – 1:15 PM", title: "Dietitian Hot Balanced Lunch", description: "Hot, delicious, RD-approved 3-course meal tailored to diabetic, low-sodium, or cultural diets.", icon: "Utensils" },
  { time: "1:15 PM – 2:30 PM", title: "Social Activities, Music & Crafts", description: "Live music performances, art painting, bingo games, gardening, and family social worker chats.", icon: "Music" },
  { time: "2:30 PM – 3:15 PM", title: "Afternoon Refreshments & Quiet Time", description: "Nutritious afternoon snack, tea, relaxation, and departure preparation.", icon: "Heart" },
  { time: "3:30 PM – 4:30 PM", title: "Safe Transportation Home", description: "Escorted return ride in wheelchair-accessible vans directly back to home doorsteps.", icon: "Bus" }
];

export const TRANSIT_INFO = {
  address: "1550 Steiner St, San Francisco, CA 94115",
  crossStreets: "Between Geary Blvd & Post St (Western Addition / Lower Pacific Heights)",
  muniLines: [
    { line: "38 / 38R Geary", stop: "Geary Blvd & Steiner St (1 block away)" },
    { line: "22 Fillmore", stop: "Fillmore St & Geary Blvd (2 blocks away)" },
    { line: "31 Balboa", stop: "Eddy St & Divisadero St" },
    { line: "2 Sutter", stop: "Sutter St & Steiner St (3 blocks away)" }
  ],
  accessibility: [
    "Dedicated passenger loading zone directly in front of 1550 Steiner St",
    "Level, step-free entrance with automatic ADA sliding doors",
    "On-site wheelchair ramps, wide corridors, and accessible restrooms",
    "Center-operated wheelchair lift vans available for door-to-door transport"
  ],
  parking: "Metered street parking along Steiner St & Geary Blvd. Public parking garage at Japan Center (1610 Geary Blvd, 3 blocks east)."
};

export const FAQS = [
  {
    q: "What is Community-Based Adult Services (CBAS)?",
    a: "CBAS (formerly Adult Day Health Care or ADHC) is an intensive, specialized Medi-Cal managed care benefit that provides medical, rehabilitative, and social services to older adults and individuals with disabilities. It allows participants to remain safely in their homes rather than moving into a nursing facility."
  },
  {
    q: "How much does CBAS cost for Medi-Cal beneficiaries?",
    a: "For eligible Medi-Cal members (San Francisco Health Plan, Anthem Blue Cross, or Fee-for-Service), CBAS services—including nursing, therapy, meals, activities, and van transportation—are 100% covered with ZERO copay or out-of-pocket costs."
  },
  {
    q: "How many days per week can a senior attend San Francisco CBAS?",
    a: "Attendance days are determined by the Multidisciplinary Assessment Team (MDAT) and approved by your Medi-Cal plan, typically ranging from 2 to 5 days per week based on clinical need."
  },
  {
    q: "Is transportation provided to and from the center?",
    a: "Yes! San Francisco CBAS operates a fleet of wheelchair-accessible vans with trained drivers and escorts who pick up participants directly from their home in San Francisco and return them safely at the end of the day."
  },
  {
    q: "What medical professionals are on site at San Francisco CBAS?",
    a: "In accordance with California state healthcare regulations, our center features a full multidisciplinary team on site: Registered Nurses (RN), Licensed Practical Nurses, Physical Therapists (PT), Occupational Therapists (OT), Licensed Social Workers (MSW), Registered Dietitian, and Certified Activity Directors."
  },
  {
    q: "How can a physician or hospital case manager refer a patient?",
    a: "Physicians and case managers can fax a CBAS referral or History & Physical form to 415-839-9564 or call our intake desk directly at 415-963-4802. Our intake team will handle all Medi-Cal paperwork and authorization."
  }
];

export const TRANSLATIONS = {
  en: {
    title: "San Francisco CBAS",
    subtitle: "Adult Day Health Center",
    tagline: "Licensed Community-Based Adult Services",
    callUs: "Call 415-963-4802",
    faxUs: "Fax 415-839-9564",
    hours: "Mon-Fri: 8:00 AM - 4:30 PM",
    inquireNow: "Start Intake / Inquiry",
    checkEligibility: "Check Eligibility",
    navHome: "Home",
    navAbout: "About CBAS",
    navServices: "Services",
    navCompliance: "State Standards & Compliance",
    navEligibility: "Eligibility",
    navIntake: "Intake Process",
    navSchedule: "Daily Schedule",
    navLocation: "Location & Transit",
    navContact: "Contact & Referrals",
    textSize: "Text Size",
    contrast: "High Contrast",
    normal: "Normal",
    mediCalCovered: "100% Medi-Cal Covered",
    cdphLicensed: "CDPH Licensed ADHC",
    stateCompliant: "State Compliant"
  },
  es: {
    title: "San Francisco CBAS",
    subtitle: "Centro de Salud de Día para Adultos",
    tagline: "Servicios Comunitarios para Adultos Licenciados",
    callUs: "Llamar 415-963-4802",
    faxUs: "Fax 415-839-9564",
    hours: "Lun-Vie: 8:00 AM - 4:30 PM",
    inquireNow: "Iniciar Admisión",
    checkEligibility: "Verificar Elegibilidad",
    navHome: "Inicio",
    navAbout: "Sobre CBAS",
    navServices: "Servicios",
    navCompliance: "Cumplimiento Normativo",
    navEligibility: "Elegibilidad",
    navIntake: "Proceso de Admisión",
    navSchedule: "Horario Diario",
    navLocation: "Ubicación y Transporte",
    navContact: "Contacto y Referencias",
    textSize: "Tamaño de Texto",
    contrast: "Alto Contraste",
    normal: "Normal",
    mediCalCovered: "100% Cubierto por Medi-Cal",
    cdphLicensed: "Licenciado por CDPH",
    stateCompliant: "Cumple con Normas"
  },
  zh: {
    title: "舊金山 CBAS 日間醫療中心",
    subtitle: "成人日間護理健康中心",
    tagline: "社區成人服務中心 (CBAS)",
    callUs: "致電 415-963-4802",
    faxUs: "傳真 415-839-9564",
    hours: "週一至週五: 8:00 AM - 4:30 PM",
    inquireNow: "開始申請 / 諮詢",
    checkEligibility: "檢查資格",
    navHome: "首頁",
    navAbout: "關於 CBAS",
    navServices: "服務項目",
    navCompliance: "州立法規合規",
    navEligibility: "服務資格",
    navIntake: "申請流程",
    navSchedule: "每日日程",
    navLocation: "位置與交通",
    navContact: "聯繫與轉介",
    textSize: "字體大小",
    contrast: "高對比度",
    normal: "標準",
    mediCalCovered: "Medi-Cal 100% 全額資助",
    cdphLicensed: "CDPH 衛生局執照",
    stateCompliant: "符合州立標準"
  },
  tl: {
    title: "San Francisco CBAS",
    subtitle: "Pang-araw-araw na Sentro ng Kalusugan para sa Matatanda",
    tagline: "Lisensyadong Serbisyo para sa Matatanda sa Komunidad",
    callUs: "Tumawag sa 415-963-4802",
    faxUs: "Fax 415-839-9564",
    hours: "Lunes-Biyernes: 8:00 AM - 4:30 PM",
    inquireNow: "Magsimula ng Pagpapatala",
    checkEligibility: "Suriin ang Kelipikasyon",
    navHome: "Tahanan",
    navAbout: "Tungkol sa CBAS",
    navServices: "Mga Serbisyo",
    navCompliance: "Pagsunod sa Pamantayan",
    navEligibility: "Kelipikasyon",
    navIntake: "Proseso ng Pagpasok",
    navSchedule: "Araw-araw na Iskedyul",
    navLocation: "Lokasyon at Sakay",
    navContact: "Pakatagpo at Sanggunian",
    textSize: "Laki ng Teksto",
    contrast: "Mataas na Kontras",
    normal: "Karamihan",
    mediCalCovered: "100% Sakop ng Medi-Cal",
    cdphLicensed: "May Lisensya ng CDPH",
    stateCompliant: "Sumusunod sa Pamantayan"
  }
};
