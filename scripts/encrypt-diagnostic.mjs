// Encrypts private/diagnostic.json with the access code so only ciphertext ships in the repo and site.
// Usage: node scripts/encrypt-diagnostic.mjs <ACCESS_CODE>
import { readFileSync, writeFileSync } from "node:fs";
import { webcrypto as crypto } from "node:crypto";

const code = (process.argv[2] || "").trim().toUpperCase();
if (!code) { console.error("Usage: node scripts/encrypt-diagnostic.mjs <ACCESS_CODE>"); process.exit(1); }

const plain = new TextEncoder().encode(readFileSync("private/diagnostic.json", "utf8"));
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(code), "PBKDF2", false, ["deriveKey"]);
const key = await crypto.subtle.deriveKey({ name: "PBKDF2", salt, iterations: 250000, hash: "SHA-256" }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
const data = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plain));
const b64 = (u) => Buffer.from(u).toString("base64");
writeFileSync("src/diagnostic/content.enc.json", JSON.stringify({ salt: b64(salt), iv: b64(iv), data: b64(data) }) + "\n");
console.log("Wrote src/diagnostic/content.enc.json");
