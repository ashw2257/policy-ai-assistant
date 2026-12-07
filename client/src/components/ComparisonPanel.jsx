import { useEffect, useState } from "react";
import { GitCompareArrows, FileText } from "lucide-react";
import api from "../services/api";

export default function ComparisonPanel() {
  const [documents, setDocuments] = useState([]);
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => { api.get("/documents").then(r => setDocuments(r.data.documents || [])).catch(e => setError(e.message)); }, []);

  async function compare(e) {
    e.preventDefault(); setError(""); setResult(null); setLoading(true);
    try { const { data } = await api.post("/compare", { documentA: a, documentB: b }); setResult(data.comparison); }
    catch (err) { setError(err.response?.data?.message || err.message); }
    finally { setLoading(false); }
  }

  return <div className="stack">
    <form className="panel compare-select" onSubmit={compare}>
      <div className="section-heading"><div><h3>Select policies to compare</h3><p>Compare two uploaded documents or different versions of the same policy.</p></div><div className="compare-icon"><GitCompareArrows/></div></div>
      <div className="compare-grid">
        <label className="field">Document A<select value={a} onChange={e => setA(e.target.value)} required><option value="">Choose first document</option>{documents.map(d => <option key={d._id} value={d._id}>{d.title} · {d.version}</option>)}</select></label>
        <div className="versus">VS</div>
        <label className="field">Document B<select value={b} onChange={e => setB(e.target.value)} required><option value="">Choose second document</option>{documents.map(d => <option key={d._id} value={d._id}>{d.title} · {d.version}</option>)}</select></label>
      </div>
      {error && <div className="alert error">{error}</div>}
      <button className="button primary" disabled={loading || !a || !b || a === b}><GitCompareArrows size={16}/>{loading ? "Comparing clauses..." : "Compare documents"}</button>
    </form>
    {result && <div className="panel result-panel"><div className="section-heading"><div><h3>AI comparison summary</h3><p>Differences generated from the selected source documents.</p></div><span className="status approved">Complete</span></div><div className="compare-docs"><div><FileText/>{result.documentA.title} <b>{result.documentA.version}</b></div><div><FileText/>{result.documentB.title} <b>{result.documentB.version}</b></div></div><div className="comparison-summary">{result.summary}</div></div>}
  </div>;
}
