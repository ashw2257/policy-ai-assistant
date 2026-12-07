const Document = require("../models/Document");
const { generateAnswer } = require("./groqService");

async function compareDocuments(idA, idB, role) {
  const [a, b] = await Promise.all([Document.findById(idA), Document.findById(idB)]);
  if (!a || !b) throw new Error("Both documents must exist.");
  if (role !== "admin" && (a.visibility === "Restricted" || b.visibility === "Restricted")) {
    const error = new Error("You do not have permission to compare one or more selected documents.");
    error.status = 403;
    throw error;
  }

  const prompt = `Compare only the supplied policy text. Identify supported additions, removals and changed requirements. Do not infer legal meaning beyond the text. Cite each difference using the document title, version and section/page metadata. If no clear difference is found, say so.

DOCUMENT A: ${a.title} ${a.version}
${a.extractedText.slice(0, 14000)}

DOCUMENT B: ${b.title} ${b.version}
${b.extractedText.slice(0, 14000)}`;
  const summary = await generateAnswer(prompt);
  return {
    documentA: { id: a._id, title: a.title, version: a.version },
    documentB: { id: b._id, title: b.title, version: b.version },
    summary
  };
}

module.exports = { compareDocuments };
