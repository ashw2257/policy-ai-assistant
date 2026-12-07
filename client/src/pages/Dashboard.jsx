import { useEffect, useState } from "react";
import { FileText, Database, MessageSquare, AlertTriangle, UploadCloud, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import DocumentCard from "../components/DocumentCard";

export default function Dashboard() {
  const [docs, setDocs] = useState([]);
  const [audit, setAudit] = useState([]);
  useEffect(() => { api.get("/documents").then(r => setDocs(r.data.documents || [])).catch(() => {}); api.get("/audit").then(r => setAudit(r.data.logs || [])).catch(() => {}); }, []);
  const stats = [
    ["Total documents", docs.length, FileText, "Uploaded policy files"],
    ["Indexed documents", docs.filter(d => d.chunkCount > 0).length, Database, "Ready for semantic search"],
    ["Questions asked", audit.filter(a => a.action === "QUESTION_ANSWERED").length, MessageSquare, "Recorded interactions"],
    ["Needs review", docs.filter(d => d.status !== "Approved").length, AlertTriangle, "Draft or review status"]
  ];
  return <div className="page">
    <div className="page-heading"><div><div className="eyebrow">OVERVIEW</div><h1>Good morning. Welcome to PolicyAI.</h1><p>Your policy knowledge workspace, grounded in trusted documents.</p></div><Link className="button primary" to="/upload"><UploadCloud size={16}/> Upload document</Link></div>
    <div className="stats-grid">{stats.map(([label, value, Icon, sub]) => <div className="stat-card panel" key={label}><div className="stat-top"><span>{label}</span><div className="stat-icon"><Icon size={18}/></div></div><strong>{value}</strong><small>{sub}</small></div>)}</div>
    <div className="dashboard-grid">
      <div className="panel section-panel"><div className="section-heading"><div><h3>Recent documents</h3><p>Your latest uploaded policies</p></div><Link to="/documents" className="link-button">View all <ArrowUpRight size={14}/></Link></div>{docs.slice(0,5).map(doc => <DocumentCard key={doc._id} doc={doc}/>)}{!docs.length && <div className="empty-state"><FileText size={28}/><b>No documents yet</b><p>Upload your first policy to get started.</p><Link to="/upload" className="button primary">Upload a document</Link></div>}</div>
      <div className="side-stack">
        <div className="panel quick-panel"><div className="quick-icon"><Sparkles/></div><h3>Ask your policy assistant</h3><p>Find precise answers across your uploaded policies with source citations.</p><Link to="/chat" className="button primary full-width">Start a conversation</Link></div>
        <div className="panel section-panel"><div className="section-heading"><div><h3>Recent activity</h3><p>Latest workspace events</p></div></div>{audit.slice(0,5).map(log => <div className="activity-row" key={log._id}><span className="activity-dot"/><div><b>{log.action.replaceAll("_"," ").toLowerCase()}</b><small>{new Date(log.createdAt).toLocaleString()}</small></div></div>)}{!audit.length && <p className="muted tiny">Activity will appear here.</p>}</div>
      </div>
    </div>
  </div>;
}
