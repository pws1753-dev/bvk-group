import { SITE_EMAIL } from "@/lib/site";

const utf8 = new TextEncoder();
const windows1252 = new TextDecoder("windows-1252");
const namedEntities: Record<string, string> = {
  "â": "acirc",
  "Ã": "Atilde",
  "Â": "Acirc",
  "€": "euro",
  "™": "trade",
  "¢": "cent",
  "‚": "sbquo",
  "„": "bdquo",
  "“": "ldquo",
  "”": "rdquo",
  "‘": "lsquo",
  "’": "rsquo",
  "–": "ndash",
  "—": "mdash",
  "¦": "brvbar",
  "œ": "oelig",
  "˜": "tilde",
};

function misreadUtf8(text: string) {
  const bytes = utf8.encode(text);
  return [windows1252.decode(bytes), String.fromCharCode(...bytes)];
}

function encodedCharacter(character: string) {
  const literal = character.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
  const code = character.codePointAt(0)!;
  const ampersand = "&(?:amp;)*";
  const named = namedEntities[character];
  return "(?:" + [
    literal,
    ampersand + "#0*" + code + ";",
    ampersand + "#[xX]0*" + code.toString(16).replace(/[a-f]/g, (hex) => "[" + hex + hex.toUpperCase() + "]") + ";",
    ...(named ? [ampersand + named + ";"] : []),
  ].join("|") + ")";
}

// Repair only recognised punctuation sequences. Decoding arbitrary HTML entities
// here could change how the browser interprets the original markup.
const replacements = new Map<string, string>();
for (const punctuation of "•–—‘’“”…₹™©®°±µ×é ") {
  for (const once of misreadUtf8(punctuation)) {
    const replacement = punctuation === "\u00a0" ? " " : punctuation;
    replacements.set(once, replacement);
    for (const twice of misreadUtf8(once)) replacements.set(twice, replacement);
  }
}
const repairs = [...replacements]
  .sort(([left], [right]) => right.length - left.length)
  .map(([broken, replacement]) => [
    new RegExp([...broken].map(encodedCharacter).join(""), "g"),
    replacement,
  ] as const);
const incompletePunctuation = new RegExp(
  encodedCharacter("â") + "(?:" + encodedCharacter("€") + "|" + encodedCharacter("\u0080") + ")\uFFFD?",
  "g",
);

const OLD_EMAILS = /(?:info|marketing|sales|enquiry|contact)@(?:bvkgroup\.in|wmwindia\.com|bvkhydrotech\.in)/gi;

export function repairText(text: string): string {
  let out = text.replace(OLD_EMAILS, SITE_EMAIL);
  if (!/(?:[âÂÃ]|&(?:amp;)*(?:#|acirc;|Acirc;|Atilde;))/.test(out)) return out;
  for (const [pattern, replacement] of repairs) out = out.replace(pattern, replacement);
  return out.replace(incompletePunctuation, "").replace(/Â(?=\s)/g, "");
}

/** Removes a hand-typed bullet at the start of a list item. */
export function stripListBullets(html: string): string {
  const marker = "(?:&bull;|&#8226;|&#x2022;|•|·)";
  const lead = (open: string) => new RegExp("(" + open + "\\s*)(?:" + marker + "\\s*)+", "g");
  return repairText(html)
    .replace(lead("<li[^>]*>\\s*(?:<p[^>]*>)?"), "$1")
    .replace(lead("<p[^>]*policy-bullet[^>]*>"), "$1");
}

/** Repairs strings after parsing so JSON-escaped corruption can also be recognised. */
export async function readJson<T = unknown>(response: Response): Promise<T> {
  return JSON.parse(await response.text(), (_, value) =>
    typeof value === "string" ? repairText(value) : value,
  ) as T;
}
