import machineData from "@/data/machines.json";
import filterData from "@/data/filters.json";
import engineData from "@/data/engines.json";
import couplerData from "@/data/couplers.json";
import type { CouplerRecord, EngineRecord, FilterRecord, MachineRecord } from "@/types/spec";

const asArray = <T>(value: T[] | null | undefined): T[] => Array.isArray(value) ? value : [];
export const machines = machineData as MachineRecord[];
export const filters = (filterData as FilterRecord[]).map((filter) => ({ ...filter, crossReferences: asArray(filter.crossReferences), compatibleMachineSlugs: asArray(filter.compatibleMachineSlugs), sources: asArray(filter.sources) }));
export const engines = engineData as EngineRecord[];
export const couplers = couplerData as CouplerRecord[];

export const getMachine = (slug: string) => machines.find((record) => record.slug === slug);
export const getFilter = (slug: string) => filters.find((record) => record.slug === slug);
export const getEngine = (slug: string) => engines.find((record) => record.slug === slug);
export const getCoupler = (slug: string) => couplers.find((record) => record.slug === slug);
export const machinesForEngine = (slug: string) => machines.filter((record) => record.engineSlug === slug);
export const machineFilters = (machine: MachineRecord) => asArray(machine.filterSlugs).map(getFilter).filter((filter): filter is FilterRecord => Boolean(filter));
export const machineCouplers = (machine: MachineRecord) => asArray(machine.couplerSlugs).map(getCoupler).filter((coupler): coupler is CouplerRecord => Boolean(coupler));
export const filterMachines = (filter: FilterRecord) => asArray(filter.compatibleMachineSlugs).map(getMachine).filter((machine): machine is MachineRecord => Boolean(machine));
export const normalizePartNumber = (value: string) => value.toUpperCase().replace(/[^A-Z0-9]/g, "");
