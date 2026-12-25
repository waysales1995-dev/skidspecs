export const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const crossSlug = (from: string, to: string) => `${slugify(from)}-to-${slugify(to)}`;
export const mmToInches = (mm: number) => mm / 25.4;
export const litersToQuarts = (liters: number) => liters * 1.05668821;
