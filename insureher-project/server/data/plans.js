export const plans = [
  {
    name: 'HerHealth Essential', provider: 'Aarogya Secure', category: 'Health',
    description: 'Everyday health protection with hospitalization, preventive checkups and women-focused wellness benefits.',
    monthlyPremium: 899, coverageAmount: 1000000, minAge: 18, maxAge: 60,
    tags: ['hospitalization', 'wellness', 'preventive care'],
    features: ['Cashless hospitalization network', 'Annual health checkup', 'Women wellness consultations', 'Day-care procedures'],
    bestFor: ['Student / early career', 'Independent professional'], waitingPeriod: '30 days for standard illness; policy-specific exclusions apply'
  },
  {
    name: 'MotherCare Plus', provider: 'NurtureCover', category: 'Maternity',
    description: 'Maternity-focused protection covering eligible prenatal care, delivery expenses and newborn hospitalization.',
    monthlyPremium: 1699, coverageAmount: 750000, minAge: 21, maxAge: 42,
    tags: ['maternity', 'newborn', 'pregnancy'],
    features: ['Eligible delivery expenses', 'Prenatal and postnatal benefits', 'Newborn hospitalization benefit', 'Tele-consult support'],
    bestFor: ['Planning a family'], waitingPeriod: '24 months for maternity benefits'
  },
  {
    name: 'SheProtect Life', provider: 'FutureNest Life', category: 'Life',
    description: 'Term-life protection designed to help protect family income and long-term financial goals.',
    monthlyPremium: 1199, coverageAmount: 5000000, minAge: 20, maxAge: 55,
    tags: ['term life', 'income protection', 'family'],
    features: ['High life cover', 'Nominee benefit', 'Optional critical illness rider', 'Digital policy management'],
    bestFor: ['Raising a family', 'Planning a family'], waitingPeriod: 'Coverage subject to underwriting and policy issuance'
  },
  {
    name: 'PinkShield Critical Care', provider: 'WellSure', category: 'Critical Illness',
    description: 'Lump-sum protection for listed critical illnesses with focus on conditions that can materially affect women.',
    monthlyPremium: 1399, coverageAmount: 2000000, minAge: 18, maxAge: 60,
    tags: ['critical illness', 'cancer', 'recovery'],
    features: ['Lump-sum payout for listed illnesses', 'Recovery support', 'Second medical opinion', 'Optional family add-on'],
    bestFor: ['Independent professional', 'Raising a family', 'Pre-retirement'], waitingPeriod: '90 days; survival period may apply'
  },
  {
    name: 'ActiveHer Accident Cover', provider: 'MoveSafe General', category: 'Personal Accident',
    description: 'Affordable accident protection for active lifestyles, commuting and work-related travel.',
    monthlyPremium: 449, coverageAmount: 1000000, minAge: 18, maxAge: 65,
    tags: ['accident', 'commute', 'disability'],
    features: ['Accidental death benefit', 'Permanent disability benefit', 'Emergency assistance', 'Affordable monthly premium'],
    bestFor: ['Student / early career', 'Independent professional'], waitingPeriod: 'Accident coverage starts as stated in issued policy'
  },
  {
    name: 'HerHealth Premium', provider: 'Aarogya Secure', category: 'Health',
    description: 'Enhanced health protection with higher limits, wider room eligibility and added preventive-care benefits.',
    monthlyPremium: 2199, coverageAmount: 2500000, minAge: 25, maxAge: 65,
    tags: ['premium health', 'high coverage', 'hospital'],
    features: ['₹25 lakh health cover', 'Enhanced room eligibility', 'Annual preventive screening', 'Mental wellness sessions'],
    bestFor: ['Raising a family', 'Pre-retirement'], waitingPeriod: '30 days for standard illness; policy-specific exclusions apply'
  },
  {
    name: 'FamilyFirst Woman', provider: 'FutureNest Life', category: 'Life',
    description: 'Long-term family protection plan with substantial term cover and flexible nominee support.',
    monthlyPremium: 1799, coverageAmount: 10000000, minAge: 25, maxAge: 50,
    tags: ['family', 'life cover', 'high coverage'],
    features: ['₹1 crore life cover', 'Flexible payout choices', 'Nominee assistance', 'Digital claims support'],
    bestFor: ['Raising a family'], waitingPeriod: 'Coverage subject to underwriting and policy issuance'
  },
  {
    name: 'SilverHer Critical Shield', provider: 'WellSure', category: 'Critical Illness',
    description: 'Higher critical-illness protection for mid-career and pre-retirement financial resilience.',
    monthlyPremium: 2499, coverageAmount: 3000000, minAge: 40, maxAge: 65,
    tags: ['critical illness', 'pre-retirement', 'high coverage'],
    features: ['₹30 lakh lump-sum cover', 'Second opinion service', 'Recovery coaching', 'Digital claim tracking'],
    bestFor: ['Pre-retirement'], waitingPeriod: '90 days; survival period may apply'
  }
];
