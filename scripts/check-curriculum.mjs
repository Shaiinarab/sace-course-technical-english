import { readFileSync } from "node:fs";

const errors = [];
const assert = (condition, message) => {
  if (!condition) errors.push(message);
};
const weeks = JSON.parse(readFileSync(new URL("../src/data/weeks.json", import.meta.url), "utf8"));
const main = readFileSync(new URL("../src/main.ts", import.meta.url), "utf8");
const diagnostic = readFileSync(new URL("../public/sace-diag.js", import.meta.url), "utf8");

assert(Array.isArray(weeks) && weeks.length === 8, "expected exactly eight curriculum modules");
const weekIds = weeks.map(week => week.week);
assert(new Set(weekIds).size === weekIds.length, "module numbers must be unique");

for (const week of weeks) {
  const prefix = `module ${week.week}`;
  for (const field of ["title", "topic", "objective", "read", "listen", "write", "speak", "grammar", "project", "targetBand", "artifact", "aiFreeCheck", "aiPrompt"]) {
    assert(typeof week[field] === "string" && week[field].trim().length > 0, `${prefix}: ${field} is required`);
  }
  assert(Array.isArray(week.days) && week.days.length === 7, `${prefix}: expected seven daily activities`);
  assert(Array.isArray(week.vocab) && week.vocab.length > 0, `${prefix}: vocabulary list is empty`);
  assert(typeof week.targetBand === "string" && week.targetBand.includes("پیشنهادی") && week.targetBand.includes("غیررسمی"),
    `${prefix}: CEFR target must be marked provisional and unofficial`);
  assert(Array.isArray(week.resources) && week.resources.length >= 2,
    `${prefix}: add at least two curated resources`);

  for (const resource of week.resources || []) {
    assert(typeof resource.title === "string" && resource.title.trim(), `${prefix}: resource title is required`);
    assert(typeof resource.purpose === "string" && resource.purpose.trim(), `${prefix}: resource purpose is required`);
    try {
      const url = new URL(resource.url);
      assert(url.protocol === "https:", `${prefix}: resource URL must use HTTPS`);
    } catch {
      errors.push(`${prefix}: invalid resource URL: ${resource.url}`);
    }
  }
}

const questionPattern = /"q":\s*"((?:\\.|[^"\\])*)",\s*"opts":\s*\[([\s\S]*?)\],\s*"a":\s*(\d+)/g;
const questions = [...main.matchAll(questionPattern)];
assert(questions.length === 16, `expected 16 diagnostic questions; found ${questions.length}`);

for (const [index, match] of questions.entries()) {
  const optionTokens = [...match[2].matchAll(/"(?:\\.|[^"\\])*"/g)].map(token => token[0]);
  const options = optionTokens.map(token => JSON.parse(token));
  const answer = Number(match[3]);
  assert(options.length >= 2, `diagnostic question ${index + 1}: at least two options are required`);
  assert(new Set(options).size === options.length, `diagnostic question ${index + 1}: options must be unique`);
  assert(Number.isInteger(answer) && answer >= 0 && answer < options.length,
    `diagnostic question ${index + 1}: answer key is outside the option range`);
}

assert(!/stage\.id/.test(diagnostic), "diagnostic answer storage must not depend on a missing stage.id");
assert(/stage\.num/.test(diagnostic), "diagnostic answer storage must use the declared stage.num key");
assert(/link\.href/.test(diagnostic), "diagnostic next links must read the configured href field");

if (errors.length) {
  console.error(`Curriculum validation failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Curriculum structure is valid: ${weeks.length} modules, ${questions.length} diagnostic questions.`);
  console.log("Note: structural validation does not replace subject-matter review or a CEFR assessment.");
}
