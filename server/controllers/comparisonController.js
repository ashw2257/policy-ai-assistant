const AuditLog = require("../models/AuditLog");
const { compareDocuments } = require("../services/comparisonService");

exports.compare = async (req, res, next) => {
  try {
    const { documentA, documentB } = req.body;
    if (!documentA || !documentB || documentA === documentB) {
      return res.status(400).json({ message: "Select two different documents." });
    }
    const result = await compareDocuments(documentA, documentB, req.accessRole);
    await AuditLog.create({ action: "DOCUMENTS_COMPARED", documentIds: [documentA, documentB], role: req.accessRole, details: result });
    res.json({ success: true, comparison: result });
  } catch (err) { next(err); }
};
