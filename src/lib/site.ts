export const SITE_NAME = "SkidSpecs";
export const SITE_URL = "https://skidspecs.com";

export const AFFILIATE_CONFIG = {
  amazonTag:
    process.env.NEXT_PUBLIC_AMAZON_TAG ||
    process.env.AMAZON_ASSOCIATE_TAG ||
    "skidspecs-20",
  ebayCampaign: process.env.NEXT_PUBLIC_EBAY_CAMPAIGN ?? ""
};

export const canonicalUrl = (path: string) => new URL(path, SITE_URL).toString();
