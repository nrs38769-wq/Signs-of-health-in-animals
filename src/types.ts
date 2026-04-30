export interface VitalRange {
  min: number;
  max: number;
  unit: string;
  notes?: string;
}

export interface AnimalHealthData {
  id: string;
  name: string;
  scientificName?: string;
  category: 'Farm' | 'Pet' | 'Poultry';
  imageUrl: string;
  searchQuery: string;
  vitals: {
    respiratory: VitalRange;
    pulse: VitalRange | { adult: VitalRange; young?: VitalRange; large?: VitalRange; small?: VitalRange };
    temperature: VitalRange | { adult: VitalRange; young: VitalRange };
  };
  generalSigns: string[];
  mucousMembrane?: string;
  elimination?: {
    defecation: string;
    urination: string;
  };
  abnormalities: string[];
  abnormalityVisuals?: {
    label: string;
    imageUrl: string;
  }[];
  diagnosticImages?: {
    category: string;
    images: {
      label: string;
      imageUrl: string;
      hotspots?: {
        x: number;
        y: number;
        label: string;
        description: string;
      }[];
    }[];
  }[];
  scientificDetails: string;
  examinationMethods: string[];
}
