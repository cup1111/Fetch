// Pet risk data for Australia — based on breed-specific vet cost research (AUD)
// Supports acquisition pre-education: helping pet owners understand likely costs before quote entry

export type PetType = 'dog' | 'cat';

export type AgeRange = '0-2' | '3-5' | '6-9' | '10+';

export interface BreedRisk {
  breed: string;
  commonConditions: string[];
  costRanges: string[];
  ageConsiderations?: Partial<Record<AgeRange, string>>;
}

export const AGE_OPTIONS: { value: AgeRange; label: string }[] = [
  { value: '0-2', label: '0–2 years (puppy/kitten)' },
  { value: '3-5', label: '3–5 years (adult)' },
  { value: '6-9', label: '6–9 years (mature)' },
  { value: '10+', label: '10+ years (senior)' },
];

export const DOG_BREEDS: Record<string, BreedRisk> = {
  'Labrador Retriever': {
    breed: 'Labrador Retriever',
    commonConditions: [
      'Cruciate ligament (ACL) injuries',
      'Skin allergies',
      'Ear infections',
    ],
    costRanges: [
      '$3,000–$4,000 for ACL surgery',
      '$600+ per year for skin allergy treatment',
      '$439+ for ear infections (can exceed $22k for severe cases)',
    ],
    ageConsiderations: {
      '0-2': 'Puppies: watch for foreign object ingestion — curious eaters.',
      '3-5': 'ACL injuries peak in this age range.',
      '6-9': 'Arthritis and joint issues become more common.',
    },
  },
  'Golden Retriever': {
    breed: 'Golden Retriever',
    commonConditions: [
      'Hip dysplasia',
      'Ear infections',
      'Skin allergies',
    ],
    costRanges: [
      '$5,000–$6,000 for hip replacement surgery',
      '$439+ for ear infections',
      '$667+ for skin conditions (can reach $21k+ for chronic cases)',
    ],
    ageConsiderations: {
      '3-5': 'Hip dysplasia often surfaces in young adults.',
      '6-9': 'Higher risk of cancer and arthritis.',
    },
  },
  'French Bulldog': {
    breed: 'French Bulldog',
    commonConditions: [
      'BOAS (breathing difficulties)',
      'Skin conditions',
      'IVDD (spinal disc disease)',
    ],
    costRanges: [
      '$5,000+ for BOAS surgery',
      '$500+ for skin condition sub-limits (Fetch has no sub-limits)',
      '$5,000+ for IVDD surgery',
    ],
    ageConsiderations: {
      '0-2': 'Heat stress and breathing issues common in pups.',
      '6-9': 'IVDD risk increases with age.',
    },
  },
  'German Shepherd': {
    breed: 'German Shepherd',
    commonConditions: [
      'Hip dysplasia',
      'Elbow dysplasia',
      'Gastrointestinal issues',
    ],
    costRanges: [
      '$5,000–$6,000 for hip surgery',
      '$4,000+ for elbow surgery',
      '$874+ for GI conditions (can exceed $37k)',
    ],
    ageConsiderations: {
      '3-5': 'Hip and elbow dysplasia often diagnosed.',
      '6-9': 'Degenerative joint disease common.',
    },
  },
  'Cavalier King Charles Spaniel': {
    breed: 'Cavalier King Charles Spaniel',
    commonConditions: [
      'Heart disease (MVD)',
      'Patellar luxation',
      'Ear infections',
    ],
    costRanges: [
      '$2,000+ for cardiac workups and ongoing medication',
      '$3,000+ for patellar luxation surgery',
      '$439+ for ear infections',
    ],
    ageConsiderations: {
      '6-9': 'Heart murmur risk increases significantly.',
      '10+': 'Most common age for MVD diagnosis.',
    },
  },
  'Australian Shepherd': {
    breed: 'Australian Shepherd',
    commonConditions: [
      'Hip dysplasia',
      'Epilepsy',
      'Eye conditions',
    ],
    costRanges: [
      '$5,000–$6,000 for hip surgery',
      'Ongoing medication and monitoring for epilepsy',
      '$1,500+ for eye surgery',
    ],
  },
  'Border Collie': {
    breed: 'Border Collie',
    commonConditions: [
      'Hip dysplasia',
      'Epilepsy',
      'Cranial cruciate ligament',
    ],
    costRanges: [
      '$5,000–$6,000 for hip surgery',
      'Ongoing medication and monitoring for epilepsy',
      '$3,000–$4,000 for cruciate surgery',
    ],
  },
  'Staffordshire Bull Terrier': {
    breed: 'Staffordshire Bull Terrier',
    commonConditions: [
      'Skin allergies',
      'Hip dysplasia',
      'Cataracts',
    ],
    costRanges: [
      '$667+ for skin conditions',
      '$5,000+ for hip surgery',
      '$1,500+ for cataract surgery',
    ],
  },
  'Beagle': {
    breed: 'Beagle',
    commonConditions: [
      'Ear infections',
      'Epilepsy',
      'Intervertebral disc disease',
    ],
    costRanges: [
      '$439+ for ear infections',
      'Ongoing medication for epilepsy',
      '$5,000+ for IVDD surgery',
    ],
  },
  'Rottweiler': {
    breed: 'Rottweiler',
    commonConditions: [
      'Hip dysplasia',
      'Osteosarcoma',
      'Cruciate ligament',
    ],
    costRanges: [
      '$5,000–$6,000 for hip surgery',
      'Cancer treatment can exceed $20,000',
      '$3,000–$4,000 for cruciate surgery',
    ],
  },
};

export const CAT_BREEDS: Record<string, BreedRisk> = {
  'Domestic Shorthair': {
    breed: 'Domestic Shorthair',
    commonConditions: [
      'Urinary blockage',
      'Foreign object ingestion',
      'Dental disease',
    ],
    costRanges: [
      '$1,500–$4,000 for emergency urinary blockage',
      '$1,600–$2,100 for GI obstruction removal',
      '$500+ for dental extractions',
    ],
    ageConsiderations: {
      '0-2': 'Foreign objects from curious kittens.',
      '6-9': 'Dental and urinary issues more common.',
    },
  },
  'Maine Coon': {
    breed: 'Maine Coon',
    commonConditions: [
      'Heart disease (HCM)',
      'Hip dysplasia',
      'Spinal muscular atrophy',
    ],
    costRanges: [
      '$2,000+ for cardiac workups',
      '$5,000+ for hip surgery',
      'Ongoing monitoring for genetic conditions',
    ],
    ageConsiderations: {
      '3-5': 'HCM screening recommended.',
      '6-9': 'Heart and joint issues often appear.',
    },
  },
  'Persian': {
    breed: 'Persian',
    commonConditions: [
      'Respiratory issues (BOAS)',
      'Skin conditions',
      'Eye problems',
    ],
    costRanges: [
      '$1,500+ for breathing issues',
      '$667+ for skin conditions',
      '$1,000+ for eye surgery',
    ],
    ageConsiderations: {
      '0-2': 'Brachycephalic issues from kittenhood.',
    },
  },
  'British Shorthair': {
    breed: 'British Shorthair',
    commonConditions: [
      'Heart disease',
      'Obesity-related conditions',
      'Dental disease',
    ],
    costRanges: [
      '$2,000+ for cardiac screening',
      '$874+ for GI/diabetes complications',
      '$500+ for dental care',
    ],
  },
  'Siamese': {
    breed: 'Siamese',
    commonConditions: [
      'Dental disease',
      'Respiratory issues',
      'Amyloidosis',
    ],
    costRanges: [
      '$500+ for dental treatment',
      '$1,500+ for respiratory treatment',
      'Ongoing kidney monitoring',
    ],
  },
  'Ragdoll': {
    breed: 'Ragdoll',
    commonConditions: [
      'Heart disease (HCM)',
      'Urinary tract issues',
      'Dental disease',
    ],
    costRanges: [
      '$2,000+ for cardiac workups',
      '$1,500+ for urinary blockages',
      '$500+ for dental care',
    ],
  },
};

export function getBreedRisk(petType: PetType, breed: string): BreedRisk | null {
  const breeds = petType === 'dog' ? DOG_BREEDS : CAT_BREEDS;
  return breeds[breed] ?? null;
}

export function getBreedsByPetType(petType: PetType): string[] {
  const breeds = petType === 'dog' ? DOG_BREEDS : CAT_BREEDS;
  return Object.keys(breeds);
}

export function getBreedsForPetType(petType: PetType | ''): string[] {
  if (!petType) return [];
  return getBreedsByPetType(petType);
}
export const AGE_RANGES = AGE_OPTIONS.map((o) => o.value);
