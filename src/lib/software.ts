import softwareData from "@/data/software.json";

export type Software = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  category: string;
  startingPrice: number;
  freeTrial: boolean;
  worksOffline: boolean;
  platforms: string[];
  features: string[];
  pros: string[];
  cons: string[];
  rating: number;
};

export type SoftwareSortBy = "rating" | "price";

export type SoftwareFilterOptions = {
  search?: string;
  freeTrial?: boolean;
  worksOffline?: boolean;
  maxPrice?: number;
  sortBy?: SoftwareSortBy;
};

const software: Software[] = softwareData;

export function getAllSoftware(): Software[] {
  return software;
}

export function getSoftwareBySlug(slug: string): Software | undefined {
  return software.find((item) => item.slug === slug);
}

export function getTopRated(limit: number): Software[] {
  if (limit <= 0) {
    return [];
  }

  return [...software].sort((a, b) => b.rating - a.rating).slice(0, limit);
}

export function filterSoftware(
  options: SoftwareFilterOptions = {},
): Software[] {
  const { search, freeTrial, worksOffline, maxPrice, sortBy } = options;
  const searchTerms =
    search
      ?.trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean) ?? [];

  const results = software.filter((item) => {
    if (freeTrial !== undefined && item.freeTrial !== freeTrial) {
      return false;
    }

    if (worksOffline !== undefined && item.worksOffline !== worksOffline) {
      return false;
    }

    if (maxPrice !== undefined && item.startingPrice > maxPrice) {
      return false;
    }

    if (searchTerms.length > 0) {
      const searchableText = [
        item.name,
        item.shortDescription,
        item.category,
        ...item.platforms,
        ...item.features,
        ...item.pros,
        ...item.cons,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchTerms.every((term) => searchableText.includes(term))) {
        return false;
      }
    }

    return true;
  });

  if (sortBy === "rating") {
    return results.sort((a, b) => b.rating - a.rating);
  }

  if (sortBy === "price") {
    return results.sort((a, b) => a.startingPrice - b.startingPrice);
  }

  return results;
}
