// PreToolUse hook: stops Claude from writing code that exposes a customer's
// phone number or PAN. Claude Code sends the pending edit as JSON on stdin.
// Exit 0 lets the edit through. Exit 2 blocks it and shows Claude the message.

import { readFileSync } from "node:fs";

const { tool_input: input = {} } = JSON.parse(readFileSync(0, "utf8"));
const file = input.file_path ?? "";

// The lead data and the tests are allowed to contain sample numbers.
if (/[\\/](data|tests)[\\/]/.test(file)) process.exit(0);

// Only look at the code being added, not the code being replaced.
const added = [input.content, input.new_string, ...(input.edits ?? []).map((e) => e.new_string)]
  .filter(Boolean)
  .join("\n");

// Masked use is fine: maskPhone(lead.phone), maskPan(customer.pan)
const unmasked = added.replace(/maskPhone\([\w.?]*\.phone\)|maskPan\([\w.?]*\.pan\)/g, "");

const problems = [];
if (/\.phone\b/.test(unmasked)) problems.push("uses a phone number without maskPhone()");
if (/\.pan\b/.test(unmasked)) problems.push("uses a PAN without maskPan()");
if (/(^|\D)[6-9]\d{9}(\D|$)/.test(added)) problems.push("contains a 10-digit mobile number");
if (/\b[A-Z]{5}\d{4}[A-Z]\b/.test(added)) problems.push("contains a PAN");

if (problems.length > 0) {
  console.error(
    `Blocked: this change to ${file} ${problems.join(" and ")}. ` +
      "Customer phone numbers and PANs must be masked with maskPhone() or maskPan() from src/leads.ts.",
  );
  process.exit(2);
}
