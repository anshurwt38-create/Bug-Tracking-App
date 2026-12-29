const RULES = {
  title: ["Bug Title", 3],
  description: ["Description", 5],
  stepsToReproduce: ["Steps to Reproduce", 3],
  expectedResult: ["Expected Result", 3],
  actualResult: ["Actual Result", 3],
};

export function validateBug(data) {
  for (const [field, [label, minWords]] of Object.entries(RULES)) {
    const text = String(data[field] ?? "").trim();
    const words = text.match(/[a-z]{2,}/gi) || [];

    if (words.length < minWords) {
      return `${label}: please write at least ${minWords} words.`;
    }
    // same letter 4+ times (aaaa) or 6+ consonants together (sdfghj)
    if (/([a-z])\1{3,}|[bcdfghjklmnpqrstvwxz]{6,}/i.test(text)) {
      return `${label}: this looks like random text.`;
    }
  }
  return "";
}