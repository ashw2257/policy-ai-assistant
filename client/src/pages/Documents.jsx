import { useEffect, useState } from "react";
import { Search, FilePlus2, Trash2, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import DocumentCard from "../components/DocumentCard";

export default function Documents() {
  const [docs, setDocs] = useState([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [error, setError] = useState("");
  async function load() { try { const { data } = await api.get("/documents"); setDocs(data.documents || []); } catch(e) { setError(e.message); } }
  useEffect(() => { load(); }, []);
  async function remove(id) {
    if (!window.confirm("Delete this document and its indexed chunks?")) return;
    try { await api.delete(`/documents/${id}`); load(); } catch(e) { setError(e.response?.data?.message || e.message); }
  }
  const filtered = docs.filter(d => (d.title + d.originalName).toLowerCase().includes(query.toLowerCase()) && (status === "All" || d.status === status));
  return <div className="page"><div className="page-heading"><div><div className="eyebrow">KNOWLEDGE BASE</div><h1>My documents</h1><p>Manage policy files, versions, approval status and visibility.</p></div><Link className="button primary" to="/upload"><FilePlus2 size={16}/> Add document</Link></div>
    <div className="panel table-panel"><div className="table-toolbar"><div className="search-field"><Search size={16}/><input placeholder="Search documents..." value={query} onChange={e => setQuery(e.target.value)}/></div><div className="filter-field"><Filter size={15}/><select value={status} onChange={e => setStatus(e.target.value)}><option>All</option><option>Approved</option><option>Draft</option><option>Review</option></select></div><span className="muted tiny">{filtered.length} documents</span></div>
      {error && <div className="alert error">{error}</div>}
      {filtered.map(doc => <div className="doc-with-action" key={doc._id}><DocumentCard doc={doc}/><button className="icon-button delete-button" title="Delete" onClick={() => remove(doc._id)}><Trash2 size={16}/></button></div>)}
      {!filtered.length && <div className="empty-state"><Search size={26}/><b>No matching documents</b><p>Upload a policy document or change your filters.</p></div>}
    </div>
  </div>;
}
