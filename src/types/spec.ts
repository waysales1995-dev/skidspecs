export type MachineType = "Skid steer loader" | "Compact track loader" | "Mini excavator" | "Compact tractor";

export interface CrossReference {
  fromBrand: string;
  fromPartNumber: string;
  toBrand: string;
  toPartNumber: string;
  sourceUrl: string | null;
  verified: boolean;
  note?: string | null;
}

export interface FilterRecord {
  slug: string;
  brand: string;
  partNumber: string;
  filterType: string;
  thread: string | null;
  outsideDiameterMm: number | null;
  lengthMm: number | null;
  gasketOdMm: number | null;
  micronRating: number | null;
  crossReferences: CrossReference[];
  compatibleMachineSlugs: string[];
  sources: string[];
  fitmentNote: string;
}

export interface EngineRecord {
  slug: string;
  manufacturer: string;
  model: string;
  displacementLiters: number | null;
  fuelType: string | null;
  emissionsTier: string | null;
  machineSlugs: string[];
  sources: string[];
  note: string;
}

export interface FluidSpec {
  system: string;
  fluid: string;
  capacityLiters: number | null;
  intervalHours: number | null;
  sourceUrl: string | null;
  note: string;
}

export interface SerialBreak {
  from: string | null;
  to: string | null;
  affectedParts: string[];
  sourceUrl: string | null;
  note: string;
}

export interface MachineSpecification {
  label: string;
  value: string;
  sourceUrl: string;
  context?: string | null;
}

export interface MachineRecord {
  slug: string;
  make: string;
  model: string;
  machineType: MachineType;
  years: string | null;
  engineSlug: string | null;
  engineModel: string | null;
  ratedOperatingCapacity: string | null;
  operatingWeight: string | null;
  additionalSpecs: MachineSpecification[];
  serialBreaks: SerialBreak[];
  fluidSpecs: FluidSpec[];
  filterSlugs: string[];
  couplerSlugs: string[];
  sources: string[];
  fitmentNote: string;
}

export interface CouplerRecord {
  slug: string;
  standard: string;
  bodySize: string;
  nominalInches: number;
  faceOdRangeMm: [number, number] | null;
  threadExamples: string[];
  sourceUrl: string | null;
  note: string;
}

export interface CatalogSearchResult {
  label: string;
  detail: string;
  href: string;
  kind: "machine" | "filter" | "aftermarket" | "engine" | "coupler";
  matchedText: string;
}
