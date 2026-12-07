import { useEffect, useState } from "react";
import { ClipboardList, Search } from "lucide-react";
import api from "../services/api";

export default function AuditLogs() {
  const [logs, setLogs] = useState([]);
  const [query, setQuery] = useState("");
  useEffect(() => { api.get("/audit").then(r => setLogs(r.data.logs || [])).catch(() => {}); }, []);
  const filtered = logs.filter(l => `${l.action} ${l.question} ${l.answer}`.toLowerCase().includes(query.toLowerCase()));
  return <div className="page"><div className="page-heading"><div><div className="eyebrow">TRACEABILITY</div><h1>Audit & feedback</h1><p>Review questions, retrieved evidence, answers and workspace actions.</p></div><div className="stat-icon large"><ClipboardList/></div></div>
    <div className="panel table-panel"><div className="table-toolbar"><div className="search-field"><Search size={16}/><input placeholder="Search audit events..." value={query} onChange={e => setQuery(e.target.value)}/></div><span className="muted tiny">{filtered.length} events</span></div>
      <div className="audit-table"><div className="audit-head"><span>Event</span><span>Question / Details</span><span>Role</span><span>Time</span></div>
      {filtered.map(log => <div className="audit-row" key={log._id}><b>{log.action.replaceAll("_"," ")}</b><span>{log.question || log.details?.title || log.details?.rating || "Workspace event"}{log.answer && <small>{log.answer.slice(0,100)}...</small>}</span><span className="status approved">{log.role}</span><small>{new Date(log.createdAt).toLocaleString()}</small></div>)}
      {!filtered.length && <div className="empty-state">No audit events recorded yet.</div>}</div>
    </div>
  </div>;
}
