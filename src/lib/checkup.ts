import { getAllSoftware, type Software } from "@/lib/software";

// --- Scoring constants (tune these to change how matches are ranked) ---

// Points awarded for a good fit
const POINTS_PER_MATCHED_NEED = 5; // each need keyword found in the features text
const POINTS_FITS_BUDGET = 4; // starting price is within the monthly budget
const POINTS_WORKS_OFFLINE = 3; // offline was requested and the software works offline
const POINTS_FREE_TRIAL = 3; // a free trial was requested and one is offered
const POINTS_PLATFORM_MATCH = 4; // the requested platform is supported
const RATING_POINTS_PER_STAR = 2; // small bonus: rating (out of 5) x this value

// Penalties so weaker options score lower without being removed from the results
const OVER_BUDGET_RATIO = 1.25; // price above budget x this counts as "clearly over budget"
const PENALTY_OVER_BUDGET = 6; // clearly over budget
const PENALTY_MISSING_OFFLINE = 8; // offline was required but is not supported
const PENALTY_MISSING_PLATFORM = 8; // a platform was required but is not supported

// How many matches to return
const TOP_MATCH_COUNT = 3;

export type CheckupPlatform = "Windows" | "Android" | "iOS" | "Web";

export const CHECKUP_PLATFORMS: readonly CheckupPlatform[] = [
  "Windows",
  "Android",
  "iOS",
  "Web",
];

export type CheckupAnswers = {
  /** Monthly budget in USD. Undefined when the question was left blank. */
  maxBudget?: number;
  /** The user asked for software that works offline. */
  needsOffline: boolean;
  /** The user wants a free trial. */
  wantsFreeTrial: boolean;
  /** Preferred platform, or "" for "any". */
  platform: CheckupPlatform | "";
  /** Feature keywords to match against each software's features text. */
  needs: string[];
};

export type CheckupMatch = {
  software: Software;
  /** Total points for this software (higher is a better fit). */
  score: number;
  /** Short, human-readable reasons this software is a good fit. */
  reasons: string[];
};

function buildMatch(
  software: Software,
  answers: CheckupAnswers,
  normalizedNeeds: string[],
): CheckupMatch {
  let score = 0;
  const reasons: string[] = [];
  const featuresText = software.features.join(" ").toLowerCase();

  // Matched needs: simple case-insensitive substring match on the features text
  for (const need of normalizedNeeds) {
    if (featuresText.includes(need)) {
      score += POINTS_PER_MATCHED_NEED;
      reasons.push(`Includes ${need} features`);
    }
  }

  // Budget: a clear bonus when it fits, a penalty only when clearly over budget
  if (answers.maxBudget !== undefined) {
    if (software.startingPrice <= answers.maxBudget) {
      score += POINTS_FITS_BUDGET;
      reasons.push("Fits your budget");
    } else if (
      software.startingPrice >
      answers.maxBudget * OVER_BUDGET_RATIO
    ) {
      score -= PENALTY_OVER_BUDGET;
    }
  }

  // Offline support
  if (answers.needsOffline) {
    if (software.worksOffline) {
      score += POINTS_WORKS_OFFLINE;
      reasons.push("Works offline");
    } else {
      score -= PENALTY_MISSING_OFFLINE;
    }
  }

  // Free trial (missing trial simply earns no points)
  if (answers.wantsFreeTrial && software.freeTrial) {
    score += POINTS_FREE_TRIAL;
    reasons.push("Has a free trial");
  }

  // Platform support
  if (answers.platform) {
    const supportsPlatform = software.platforms.some(
      (platform) =>
        platform.toLowerCase() === answers.platform.toLowerCase(),
    );

    if (supportsPlatform) {
      score += POINTS_PLATFORM_MATCH;
      reasons.push(`Supports ${answers.platform}`);
    } else {
      score -= PENALTY_MISSING_PLATFORM;
    }
  }

  // Small bonus based on rating
  score += software.rating * RATING_POINTS_PER_STAR;

  if (reasons.length === 0) {
    reasons.push("Strong overall rating");
  }

  return { software, score: Math.round(score), reasons };
}

/**
 * Scores every software against the check-up answers and returns the
 * top 3 matches, best fit first. Nothing is filtered out, so software that
 * is over budget or missing a required feature still appears when it is
 * the best of the remaining options.
 */
export function scoreSoftware(answers: CheckupAnswers): CheckupMatch[] {
  const normalizedNeeds = [
    ...new Set(
      answers.needs
        .map((need) => need.trim().toLowerCase())
        .filter(Boolean),
    ),
  ];

  return getAllSoftware()
    .map((software) => buildMatch(software, answers, normalizedNeeds))
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.software.rating - a.software.rating ||
        a.software.startingPrice - b.software.startingPrice,
    )
    .slice(0, TOP_MATCH_COUNT);
}
