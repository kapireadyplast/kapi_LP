import { KAPI_PRODUCTS, KAPI_DEALERS, ProductItem, DealerItem } from "@/data/kapiData";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

interface BackendProduct {
  id: string;
  name: string;
  description?: string | null;
  category?: string | null;
  image?: string | null;
  unit?: string | null;
  weightKg?: number | null;
  features?: string[];
  variants?: Array<{ id: string; sku: string; size: string }>;
}

interface BackendDealer {
  id: string;
  name: string;
  businessName?: string | null;
  phone: string;
  address?: string | null;
  role: "DISTRIBUTOR" | "RETAILER";
}

export function toSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function matchStaticProduct(name: string): ProductItem | undefined {
  const lower = name.toLowerCase();
  return KAPI_PRODUCTS.find((p) => {
    const pLower = p.name.toLowerCase();
    return (
      lower === pLower ||
      (lower.includes("k1") && pLower.includes("k1")) ||
      (lower.includes("k2") && pLower.includes("k2")) ||
      (lower.includes("k3") && pLower.includes("k3")) ||
      (lower.includes("k4") && pLower.includes("k4")) ||
      (lower.includes("blockgrip") && pLower.includes("blockgrip")) ||
      (lower.includes("plaster") && pLower.includes("plaster"))
    );
  });
}

function mapBackendProduct(raw: BackendProduct): ProductItem {
  const matched = matchStaticProduct(raw.name);
  const weight = raw.weightKg ? `${raw.weightKg} KG Bag` : matched?.weight || "20 KG Bag";

  return {
    id: raw.id,
    slug: matched?.slug || toSlug(raw.name),
    name: raw.name,
    code: matched?.code || raw.variants?.[0]?.sku || raw.name.slice(0, 12).toUpperCase(),
    grade: matched?.grade || raw.category || "Standard",
    category: raw.category || matched?.category || "Tile Adhesive",
    weight,
    image: raw.image || matched?.image || "",
    accentColor: matched?.accentColor || "#2563eb",
    summary:
      raw.description ||
      matched?.summary ||
      "Polymer-modified construction material engineered for superior bonding and durability.",
    applications: matched?.applications || [
      "Residential & commercial construction",
      "Interior & exterior masonry surfaces",
      "Reliable site performance",
    ],
    highlights:
      raw.features && raw.features.length > 0
        ? raw.features
        : matched?.highlights || ["Ready to Use", "Water Resistant", "Save Time & Labour", "Superior Bonding"],
    variants: raw.variants,
  };
}

export async function fetchPublicProducts(): Promise<{
  products: ProductItem[];
  isLive: boolean;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/public/products`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed");
    const json = await res.json();
    const list: BackendProduct[] = Array.isArray(json?.data) ? json.data : [];
    if (list.length === 0) {
      return { products: KAPI_PRODUCTS, isLive: false };
    }
    return {
      products: list.map(mapBackendProduct),
      isLive: true,
    };
  } catch {
    return { products: KAPI_PRODUCTS, isLive: false };
  }
}

export async function fetchPublicDealers(): Promise<{
  dealers: DealerItem[];
  isLive: boolean;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/public/dealers`, {
      cache: "no-store",
    });
    if (!res.ok) throw new Error("Failed");
    const json = await res.json();
    const list: BackendDealer[] = Array.isArray(json?.data) ? json.data : [];
    if (list.length === 0) {
      return { dealers: KAPI_DEALERS, isLive: false };
    }
    return {
      dealers: list.map((d) => ({
        id: d.id,
        name: d.name,
        businessName: d.businessName,
        phone: d.phone,
        address: d.address || "Gujarat, India",
        role: d.role,
      })),
      isLive: true,
    };
  } catch {
    return { dealers: KAPI_DEALERS, isLive: false };
  }
}

export interface InquiryPayload {
  name: string;
  businessName?: string;
  phone: string;
  city: string;
  role: string;
  product: string;
  message?: string;
}

export async function submitPublicInquiry(payload: InquiryPayload): Promise<{
  ok: boolean;
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE}/api/public/inquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || json?.success === false) {
      return { ok: false, error: json?.error || "Failed to submit inquiry. Please try again." };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      error: "Unable to reach the server right now. Please call +91 95729 95730 directly.",
    };
  }
}
