// Words that must never appear in anything GoRido publishes (blogs, service pages). Search engines
// treat them as spam signals, and one stray "hacks" or worse can pull the whole site down in ranking.
const BLOCKED = [
    "hack", "hacks", "hacked", "hacking", "hacker",
    "porn", "porno", "pornography", "xxx", "nsfw", "escort", "escorts",
    "casino", "betting", "gambling", "satta",
    "weapon", "weapons", "firearm", "firearms", "ammunition",
    "narcotics", "cocaine", "heroin", "ganja",
];
const PATTERN = new RegExp(`\\b(${BLOCKED.join("|")})\\b`, "i");

// Returns the first blocked word found in any of the given values, or null
export const findBlockedWord = (...values) => {
    for (const value of values.flat()) {
        if (value === undefined || value === null) continue;
        const match = String(value).match(PATTERN);
        if (match) return match[1].toLowerCase();
    }
    return null;
};
