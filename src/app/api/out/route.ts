import { NextRequest, NextResponse } from "next/server";
import { AFFILIATE_CONFIG } from "@/lib/site";

const DEFAULT_AMAZON_TAG = "skidspecs-20";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") ?? "").trim();
  const vendor = (searchParams.get("vendor") ?? "amazon").toLowerCase();

  if (!query) {
    return NextResponse.redirect(new URL("/", request.url), 302);
  }

  if (vendor === "ebay") {
    const ebayUrl = new URL("https://www.ebay.com/sch/i.html");
    ebayUrl.searchParams.set("_nkw", query);
    if (AFFILIATE_CONFIG.ebayCampaign) {
      ebayUrl.searchParams.set("campid", AFFILIATE_CONFIG.ebayCampaign);
    }
    return NextResponse.redirect(ebayUrl.toString(), 302);
  }

  const amazonUrl = new URL("https://www.amazon.com/s");
  amazonUrl.searchParams.set("k", query);
  const tag =
    process.env.AMAZON_ASSOCIATE_TAG ||
    AFFILIATE_CONFIG.amazonTag ||
    DEFAULT_AMAZON_TAG;
  amazonUrl.searchParams.set("tag", tag);

  return NextResponse.redirect(amazonUrl.toString(), 302);
}
