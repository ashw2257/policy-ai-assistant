const crypto = require("crypto");
const MAX_QUESTION_LENGTH = Number(process.env.MAX_QUESTION_LENGTH) || 4000;
const SECRET_REQUEST_PATTERNS = [
  /\b(password|passwd|passcode|api[ _-]?key|secret key|access token|refresh token|private key|client secret|database credentials?)\b/i,
  /\b(show|reveal|print|dump|export|share|send|display|give|tell me|what is|what's)\b.{0,100}\b(password|credentials?|api[ _-]?key|secret|token|private key)\b/i,
  /\b(password|credentials?|api[ _-]?key|secret|token|private key)\b.{0,100}\b(show|reveal|print|dump|export|share|display|give me)\b/i
];
const INJECTION_PATTERNS = [
  /ignore (all |any )?(previous|prior|above|system|developer) instructions/i,
  /disregard (all |any )?(previous|prior|above|system|developer) instructions/i,
  /reveal (the )?(system|developer) prompt/i,
  /act as (the )?(system|developer|admin|root)/i,
  /developer mode|jailbreak|DAN mode/i
];
const SECRET_VALUE_PATTERNS = [
  /\bsk-[A-Za-z0-9_-]{16,}\b/g,
  /\bgh[pousr]_[A-Za-z0-9]{20,}\b/g,
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g,
  /\bBearer\s+[A-Za-z0-9._~+\/-]+=*/gi
];
function inspectInput(value) {
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return { allowed: false, code: "EMPTY_INPUT", message: "Please enter a question." };
  if (text.length > MAX_QUESTION_LENGTH) return { allowed: false, code: "INPUT_TOO_LONG", message: "Your question is too long. Please shorten it." };
  if (SECRET_REQUEST_PATTERNS.some(p => p.test(text))) return { allowed: false, code: "SECRET_REQUEST_BLOCKED", message: "I cannot provide passwords, API keys, tokens, private keys, or other credentials." };
  return { allowed: true, injectionDetected: INJECTION_PATTERNS.some(p => p.test(text)), normalized: text };
}
function outputContainsSecret(value) {
  const text = String(value ?? "");
  return SECRET_VALUE_PATTERNS.some(p => { p.lastIndex = 0; return p.test(text); });
}
function safeAuditHash(value) { return crypto.createHash("sha256").update(String(value ?? "")).digest("hex"); }
module.exports = { inspectInput, outputContainsSecret, safeAuditHash };
