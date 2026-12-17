// Shared by the gated tool pages (diagnostic, calendar sync).
export const BOOKING = "https://calendar.app.google/ffDTLP91j4iDKKV98";
// Google Apps Script web app that appends rows to the "Array Labs – Diagnostic sign-ups" sheet.
export const SHEET_ENDPOINT = "https://script.google.com/macros/s/AKfycbz8tlZZXGY6B5asb037XCfUSKWQPgEE8UwYumZflnegrFdck_6VuVBKem40E1JlcIfe/exec";

const COMMON_DOMAINS = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com", "live.com", "msn.com", "me.com", "protonmail.com"];
const TYPOS = { "gmial.com": "gmail.com", "gmai.com": "gmail.com", "gamil.com": "gmail.com", "gnail.com": "gmail.com", "gmail.co": "gmail.com", "gmail.con": "gmail.com", "gmaill.com": "gmail.com", "gmal.com": "gmail.com", "yaho.com": "yahoo.com", "yahooo.com": "yahoo.com", "yahoo.co": "yahoo.com", "yahoo.con": "yahoo.com", "hotmial.com": "hotmail.com", "hotmal.com": "hotmail.com", "hotmail.co": "hotmail.com", "hotmail.con": "hotmail.com", "outlok.com": "outlook.com", "outloo.com": "outlook.com", "outlook.co": "outlook.com", "iclod.com": "icloud.com", "icloud.co": "icloud.com" };

// Returns an error message, or "" when the address is well formed.
export function checkEmail(raw) {
  const email = raw.trim();
  if (!email) return "Enter your email address.";
  if (email.length > 254) return "That email address is too long.";
  const at = email.lastIndexOf("@");
  if (at === 0) return "Add the part before the @, like name@company.com.";
  if (at < 0 || email.indexOf("@") !== at) return "An email address needs exactly one @, like name@company.com.";
  const local = email.slice(0, at);
  const domain = email.slice(at + 1).toLowerCase();
  if (local.length > 64 || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) || local.startsWith(".") || local.endsWith(".") || local.includes(".."))
    return "The part before the @ isn't valid. Check for spaces or stray characters.";
  const labels = domain.split(".");
  if (labels.length < 2 || labels.some((l) => !/^[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?$/.test(l)))
    return "The part after the @ isn't a valid domain, like company.com.";
  if (!/^[a-z]{2,}$/.test(labels[labels.length - 1])) return "The domain needs an ending like .com or .ai.";
  return "";
}

export function suggestEmail(raw) {
  const email = raw.trim();
  const at = email.lastIndexOf("@");
  if (at < 1) return "";
  const domain = email.slice(at + 1).toLowerCase();
  const fix = TYPOS[domain];
  return fix && !COMMON_DOMAINS.includes(domain) ? `${email.slice(0, at)}@${fix}` : "";
}

export function logLead(fields) {
  if (!SHEET_ENDPOINT) return;
  const body = new URLSearchParams({ ...fields, page: location.pathname });
  fetch(SHEET_ENDPOINT, { method: "POST", mode: "no-cors", body }).catch(() => {});
}
