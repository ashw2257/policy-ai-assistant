import { useState } from "react";
import { Play, ChartNoAxesCombined, Target, Quote, ShieldCheck, Ban } from "lucide-react";
import api from "../services/api";

export default function Evaluation() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  async function run() {
    setLoading(true); setError("");
    try { const { data } = await api.post("/evaluation/run"); setData(data.evaluation); }
    catch(e) { setError(e.response?.data?.message || e.message); }
    finally { setLoading(false); }
  }
  const summary = data?.summary;
  const cards = summary ? [
    ["Retrieval hit rate", summary.retrievalHitRate, Target],
    ["Citation traceability", summary.citationTraceability, Quote],
    ["Grounded answer proxy", summary.groundedAnswerProxy, ShieldCheck],
    ["Abstention decision accuracy", summary.abstentionDecisionAccuracy, Ban]
  ] : [];
  return <div className="page"><div className="page-heading"><div><div className="eyebrow">QUALITY & VALIDATION</div><h1>System evaluation</h1><p>Measure retrieval, citations, answer grounding and abstention behaviour.</p></div><button className="button primary" onClick={run} disabled={loading}><Play size={16}/>{loading ? "Running tests..." : "Run evaluation"}</button></div>
    {error && <div className="alert error">{error}</div>}
    {!data ? <div className="panel evaluation-empty"><div className="evaluation-illustration"><ChartNoAxesCombined size={30}/></div><h3>Evaluate your RAG pipeline</h3><p>Run the built-in synthetic test cases after uploading the sample policy documents. The report includes answerable and unanswerable questions.</p><button className="button primary" onClick={run} disabled={loading}>{loading ? "Running..." : "Run evaluation"}</button></div> :
      <><div className="stats-grid">{cards.map(([label, value, Icon]) => <div className="stat-card panel" key={label}><div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={18}/></div></div><strong>{Math.round(value * 100)}%</strong><small>Measured on {summary.testCases} demo cases</small></div>)}</div>
      <div className="panel section-panel"><div className="section-heading"><div><h3>Test case results</h3><p>Inspect each test rather than relying on a single score.</p></div></div>{data.results.map((r,i) => <div className="evaluation-row" key={i}><div><b>{r.name}</b><small>{r.question}</small></div><span className={r.expectedEvidenceFound ? "status approved" : "status review"}>{r.expectedEvidenceFound ? "Evidence found" : "Evidence not found"}</span><span className={r.abstained ? "status review" : "status approved"}>{r.abstained ? "Abstained" : "Answered"}</span></div>)}<p className="muted tiny">{data.note}</p></div></>}
  </div>;
}
