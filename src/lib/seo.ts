import { SITE_NAME, SITE_URL } from "@/lib/site";

export const websiteJsonLd = () => ({ "@context": "https://schema.org", "@type": "WebSite", name: SITE_NAME, url: SITE_URL, potentialAction: { "@type": "SearchAction", target: `${SITE_URL}/?q={search_term_string}`, "query-input": "required name=search_term_string" } });
export const breadcrumbJsonLd = (items: Array<{ name: string; path: string }>) => ({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: new URL(item.path, SITE_URL).toString() })) });
export const productJsonLd = (name: string, sku: string, description: string, brand: string) => ({ "@context": "https://schema.org", "@type": "Product", name, sku, description, brand: { "@type": "Brand", name } });
export const faqJsonLd = (faqs: Array<{ question: string; answer: string }>) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) });
