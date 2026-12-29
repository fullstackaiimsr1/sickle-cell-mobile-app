// Register Screen
export const EXPERTISE_OPTIONS = ['Sickle Cell Disease', 'Pediatrics', 'Hematology', 'General Medicine', 'Others'];
export const FACILITY_OPTIONS = ['PHC', 'CHC', 'District Hospital', 'Medical College', 'Private Hospital', 'NGO Hospital'];
export const YESNO = ['Yes', 'No'];

// Choose Patient Demographics Screen
export const GENDER = ['Male', 'Female', 'Other'];
export const TRIBAL_STATUS = ['Yes', 'No', 'Undocumented'];
export const SCD_TYPES = ['HbSS', 'Beta +/Beta 0', 'HbSC', 'HbS D', 'HbS E', 'Other'];
export const GROWTH_PARAMETERS = [
  '> -1 SD (Normal)',
  '< -1 SD to -2 SD',
  '< -2 SD to -3 SD',
  '< -3 SD (Severe Stunting/Wasting)',
];
export const SICKLE_CELL_DISEASE = ['VOC', 'Anemia', 'Infection', 'Others'];

// Choose Scoring Model Screen
export const SCORING_MODELS = [
  {
    id: 'SCD_20',
    title: 'SCD 20',
    badge: 'COMPREHENSIVE',
    description:
      'A detailed, multi-domain assessment for evaluating disease severity across clinical and organ function indicators.',
  },
  {
    id: 'SCD_10',
    title: 'SCD 10',
    badge: 'PHC / CHC SUITABLE',
    description:
      'A focused assessment for medical officers in primary and community care settings.',
  },
];

// SCD-10 Scoring Screen
export interface MatrixRow {
  id: string;
  category: string;
  name: string;
  definition: string;
  labelText?: string;
  isCustomNumericInput?: boolean;
  options: { score: number; label: string }[];
}

export const SCD10_ROWS: MatrixRow[] = [
  // Demography
  {
    id: '1',
    category: 'DEMOGRAPHY',
    name: 'Age of Diagnosis',
    definition: 'Age at which Sickle Cell Disease was confirmed.',
    options: [
      { score: 1, label: '>10 yrs' },
      { score: 2, label: '5-10 yrs' },
      { score: 3, label: '2-5 yrs' },
      { score: 4, label: '< 2 yrs' },
    ],
  },
  {
    id: '2',
    category: 'DEMOGRAPHY',
    name: 'Growth Failure',
    definition: 'Specific genetic variant of sickle cell disease.',
    options: [
      { score: 1, label: '>-1 SD' },
      { score: 2, label: '< -1 to -2 SD' },
      { score: 3, label: '< -2 to -3 SD' },
      { score: 4, label: '< -3 SD' },
    ],
  },

  // Acute Clinical Events/Disease Progression
  {
    id: '3',
    category: 'CLINICAL EVENTS',
    name: 'No. of Hospitalisations (total since diagnosis/birth)',
    definition: 'Total number of hospitalizations since diagnosis or birth.',
    // labelText: 'Hospital',
    // isCustomNumericInput: true,
    options: [
      { score: 1, label: '0–3' },
      { score: 2, label: '4–6' },
      { score: 3, label: '7–10' },
      { score: 4, label: '>10' },
    ],
  },

  {
    id: '4',
    category: 'CLINICAL EVENTS',
    name: 'No. of VOC (Mod/Sev)',
    definition: 'Number of vaso-occlusive crises (moderate/severe) since diagnosis.',
    options: [
      { score: 1, label: '0–3' },
      { score: 2, label: '4–6' },
      { score: 3, label: '7–10' },
      { score: 4, label: '>10' },
    ],
  },
  {
    id: '5',
    category: 'CLINICAL EVENTS',
    name: 'No. of Transfusions',
    definition: 'Total number of blood transfusions received since diagnosis.',
    options: [
      { score: 1, label: '0–3' },
      { score: 2, label: '4–6' },
      { score: 3, label: '7–10' },
      { score: 4, label: '>10' },
    ],
  },
  {
    id: '6',
    category: 'CLINICAL EVENTS',
    name: 'Acute Chest Syndrome / Pneumonia',
    definition: 'Occurrence of acute chest syndrome or pneumonia since diagnosis.',
    options: [
      { score: 1, label: '0' },
      { score: 2, label: '1' },
      { score: 3, label: '2' },
      { score: 4, label: '3 or more' },
    ],
  },

  // Organ Dysfunction /Complications      
  {
    id: '7',
    category: 'ORGAN DYSFUNCTION',
    name: 'Stroke',
    definition: 'Occurrence of stroke since diagnosis.',
    options: [
      { score: 1, label: '0' },
      { score: 2, label: '1' },
      { score: 3, label: '2' },
      { score: 4, label: '3' },
    ],
  },
  {
    id: '8',
    category: 'ORGAN DYSFUNCTION',
    name: 'Avascular Necrosis (AVN)',
    definition: 'Occurrence of avascular necrosis since diagnosis.',
    options: [
      { score: 1, label: 'NIL' },
      { score: 2, label: 'Unilateral (Func)' },
      { score: 3, label: 'Unilateral (Dysf)' },
      { score: 4, label: 'Bilateral' },
    ],
  },

  // Lab data
  {
    id: '9',
    category: 'LAB DATA',
    name: 'HbF %',
    definition: 'Fetal hemoglobin percentage.',
    options: [
      { score: 1, label: '>30' },
      { score: 2, label: '20–30' },
      { score: 3, label: '10–20' },
      { score: 4, label: '<10' },
    ],
  },
  {
    id: '10',
    category: 'LAB DATA',
    name: 'Hb (Avg) gm/dl',
    definition: 'Average hemoglobin level in grams per deciliter.',
    labelText: 'HB level',
    isCustomNumericInput: true,
    options: [
      { score: 1, label: '>9' },
      { score: 2, label: '7–8' },
      { score: 3, label: '6–7' },
      { score: 4, label: '<6' },
    ],
  },
];

export const getSeverityScd10Info = (score: number) => {
  if (score <= 15) {
    return {
      stage: 'MILD',
      range: '10–15',
      color: '#10B981',
      bg: '#ECFDF5',
      description: 'Low clinical risk profile. Recommend standard outpatient monitoring & prophylactic management.',
    };
  } else if (score <= 23) {
    return {
      stage: 'MODERATE',
      range: '16–23',
      color: '#F59E0B',
      bg: '#FEF3C7',
      description: 'Moderate clinical risk profile. Consider dosage adjustments and targeted specialist consultation.',
    };
  } else if (score <= 30) {
    return {
      stage: 'SEVERE',
      range: '24–30',
      color: '#EF4444',
      bg: '#FEF2F2',
      description: 'High disease burden. Urgent multidisciplinary evaluation & intensive therapeutic regimen advised.',
    };
  } else {
    return {
      stage: 'VERY SEVERE',
      range: '> 30',
      color: '#7F1D1D',
      bg: '#FEE2E2',
      description: 'Critical severity level. Requires immediate tertiary clinical intervention & specialized care pathway.',
    };
  }
};

// Helper to get score for Hospitalisations based on average
export const getHospitalisationScore = (avg: number): number => {
  if (avg <= 3) return 1;
  if (avg <= 6) return 2;
  if (avg <= 10) return 3;
  return 4;
};

// Helper to get score for Hb (Avg) gm/dl based on average
export const getHbScore = (avg: number): number => {
  if (avg > 9) return 1;
  if (avg >= 7) return 2;
  if (avg >= 6) return 3;
  return 4;
};


// SCD-20 Scoring Screen
export const SCD20_ROWS: MatrixRow[] = [
  // Demography
  {
    id: '1',
    category: 'DEMOGRAPHY',
    name: 'Age of Diagnosis',
    definition: 'Age at which Sickle Cell Disease was clinically or laboratory confirmed.',
    options: [{ score: 1, label: '>10 yrs' }, { score: 2, label: '5–10 yrs' }, { score: 3, label: '2–5 yrs' }, { score: 4, label: '< 2 yrs' }]
  },
  {
    id: '2',
    category: 'DEMOGRAPHY',
    name: 'Sickle Genotype',
    definition: 'Specific genetic subtype of hemoglobinopathy impacting baseline severity.',
    options: [{ score: 1, label: 'HbS-HPFH' }, { score: 2, label: 'HbS-HbE/HbC' }, { score: 3, label: 'HbS/β (+)' }, { score: 4, label: 'HbSS/β(0)/HbSD' }]
  },
  {
    id: '3',
    category: 'DEMOGRAPHY',
    name: 'Growth Failure',
    definition: 'Deviations in height/weight growth velocity relative to standard Z-scores.',
    options: [{ score: 1, label: '>-1 SD' }, { score: 2, label: '< -1 to -2 SD' }, { score: 3, label: '< -2 to -3 SD' }, { score: 4, label: '< -3 SD' }]
  },

  // Acute Clinical Events
  {
    id: '3',
    category: 'CLINICAL EVENTS',
    name: 'No. of Hospitalisation',
    definition: 'Total inpatient hospital admissions per year due to SCD-related complications.',
    options: [{ score: 1, label: '0–3' }, { score: 2, label: '4–6' }, { score: 3, label: '7–10' }, { score: 4, label: '> 10' }]
  },
  {
    id: '4',
    category: 'CLINICAL EVENTS',
    name: 'No. of VOC (Mod-Sev)',
    definition: 'Frequency of moderate-to-severe Vaso-Occlusive Pain Crises requiring intervention.',
    options: [{ score: 1, label: '0–3' }, { score: 2, label: '4–6' }, { score: 3, label: '7–10' }, { score: 4, label: '> 10' }]
  },
  {
    id: '5',
    category: 'CLINICAL EVENTS',
    name: 'No. of Transfusions',
    definition: 'Annual blood transfusion frequency required to manage severe anemia or complications.',
    options: [{ score: 1, label: '0–3' }, { score: 2, label: '4–6' }, { score: 3, label: '7–10' }, { score: 4, label: '> 10' }]
  },
  {
    id: '6',
    category: 'CLINICAL EVENTS',
    name: 'No. of Infections',
    definition: 'Annual incidence of significant bacterial/viral systemic infections.',
    options: [{ score: 1, label: '0–1' }, { score: 2, label: '2–3' }, { score: 3, label: '4–5' }, { score: 4, label: '> 5' }]
  },
  {
    id: '7',
    category: 'CLINICAL EVENTS',
    name: 'Acute Chest Syn.',
    definition: 'Total lifetime or annual episodes of Acute Chest Syndrome (ACS).',
    options: [{ score: 1, label: '0' }, { score: 2, label: '1' }, { score: 3, label: '2' }, { score: 4, label: '3 or more' }]
  },
  {
    id: '8',
    category: 'CLINICAL EVENTS',
    name: 'Hydroxyurea Dose',
    definition: 'Current prescribed daily dosage of Hydroxyurea in mg/kg/day.',
    options: [{ score: 1, label: '10–15' }, { score: 2, label: '15–20' }, { score: 3, label: '20–25' }, { score: 4, label: '> 25' }]
  },

  // Organ Dysfunction
  {
    id: '9',
    category: 'ORGAN DYSFUNCTION',
    name: 'Hepatopathy',
    definition: 'Liver dysfunction secondary to sickling, iron overload, or hepatic crisis.',
    options: [{ score: 1, label: 'No' }, { score: 2, label: '1 Resolved' }, { score: 3, label: 'LFT Abn.' }, { score: 4, label: 'Progressive' }]
  },
  {
    id: '10',
    category: 'ORGAN DYSFUNCTION',
    name: 'Stroke',
    definition: 'History of clinical overt stroke or silent cerebral infarction.',
    options: [{ score: 1, label: '0' }, { score: 2, label: '1' }, { score: 3, label: '2' }, { score: 4, label: '3' }]
  },
  {
    id: '11',
    category: 'ORGAN DYSFUNCTION',
    name: 'Sp. Sequestration',
    definition: 'Episodes of acute splenic sequestration crisis causing rapid Hb drops.',
    options: [{ score: 1, label: '0' }, { score: 2, label: '1' }, { score: 3, label: '2' }, { score: 4, label: '3 or more' }]
  },
  {
    id: '12',
    category: 'ORGAN DYSFUNCTION',
    name: 'AVN',
    definition: 'Avascular Necrosis of bone joints (e.g., femoral/humeral heads).',
    options: [{ score: 1, label: 'Nil' }, { score: 2, label: 'Unilateral (Func)' }, { score: 3, label: 'Unilateral (Dys)' }, { score: 4, label: 'Bilateral' }]
  },
  {
    id: '13',
    category: 'ORGAN DYSFUNCTION',
    name: 'Pulmonary HT',
    definition: 'Pulmonary Hypertension risk or diagnosed elevated pulmonary artery pressure.',
    options: [{ score: 1, label: 'No' }, { score: 2, label: 'Mild' }, { score: 3, label: 'Moderate' }, { score: 4, label: 'Severe' }]
  },
  {
    id: '14',
    category: 'ORGAN DYSFUNCTION',
    name: 'Renal Dysfunction',
    definition: 'Sickle cell nephropathy range from microalbuminuria to end-stage renal disease.',
    options: [{ score: 1, label: 'No' }, { score: 2, label: 'Microalbuminuria' }, { score: 3, label: 'Non-Nephrotic' }, { score: 4, label: 'Nephrotic/Sev' }]
  },

  // Lab Data
  {
    id: '15',
    category: 'LAB DATA',
    name: 'HbF %',
    definition: 'Fetal Hemoglobin percentage; higher levels inhibit polymerization of HbS.',
    options: [{ score: 1, label: '>30' }, { score: 2, label: '20–30' }, { score: 3, label: '10–20' }, { score: 4, label: '< 10' }]
  },
  {
    id: '16',
    category: 'LAB DATA',
    name: 'HbS/HbF Ratio',
    definition: 'Ratio between sickled hemoglobin and protective fetal hemoglobin.',
    options: [{ score: 1, label: '1–5' }, { score: 2, label: '5–8' }, { score: 3, label: '8–10' }, { score: 4, label: '> 10' }]
  },
  {
    id: '17',
    category: 'LAB DATA',
    name: 'TCD (Tmax)',
    definition: 'Transcranial Doppler maximum time-averaged mean velocity (cm/s).',
    options: [{ score: 1, label: '< 170' }, { score: 2, label: '170–185' }, { score: 3, label: '185–200' }, { score: 4, label: '> 200' }]
  },
  {
    id: '18',
    category: 'LAB DATA',
    name: 'Hb (Avg) gm/dl',
    labelText: 'HB level',
    isCustomNumericInput: true,
    definition: 'Baseline average steady-state hemoglobin level in g/dL.',
    options: [{ score: 1, label: '> 9' }, { score: 2, label: '7–9' }, { score: 3, label: '6–7' }, { score: 4, label: '< 6' }]
  },
  {
    id: '19',
    category: 'LAB DATA',
    name: 'Retic %',
    definition: 'Reticulocyte count percentage indicating bone marrow red cell production.',
    options: [{ score: 1, label: '< 5' }, { score: 2, label: '5–10' }, { score: 3, label: '10–15' }, { score: 4, label: '> 15' }]
  },
];

export const getSeverityScd20Info = (score: number) => {
  if (score <= 30) {
    return {
      stage: 'MILD',
      range: '20–30',
      color: '#10B981',
      bg: '#ECFDF5',
      description: 'Low severity index. Maintenance therapy & routine monitoring recommended.',
    };
  } else if (score <= 45) {
    return {
      stage: 'MODERATE',
      range: '30–45',
      color: '#F59E0B',
      bg: '#FEF3C7',
      description: 'Moderate clinical severity. Optimization of Hydroxyurea & disease tracking suggested.',
    };
  } else if (score <= 60) {
    return {
      stage: 'SEVERE',
      range: '45–60',
      color: '#EF4444',
      bg: '#FEF2F2',
      description: 'High disease burden. Urgent sub-specialist evaluation & clinical escalation recommended.',
    };
  } else {
    return {
      stage: 'VERY SEVERE',
      range: '> 60',
      color: '#7F1D1D',
      bg: '#FEE2E2',
      description: 'Critical clinical risk profile. Comprehensive tertiary intervention care pathway indicated.',
    };
  }
};