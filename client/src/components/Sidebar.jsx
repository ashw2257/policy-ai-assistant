import { NavLink } from "react-router-dom";
import { LayoutDashboard, UploadCloud, Files, MessageSquareText, GitCompareArrows, ClipboardList, ChartNoAxesCombined, BrainCircuit, ShieldCheck } from "lucide-react";

const links = [
  ["/", "Dashboard", LayoutDashboard],
  ["/upload", "Upload Documents", UploadCloud],
  ["/documents", "My Documents", Files],
  ["/chat", "AI Policy Chat", MessageSquareText],
  ["/compare", "Compare Policies", GitCompareArrows],
  ["/audit", "Audit & Feedback", ClipboardList],
  ["/evaluation", "Evaluation", ChartNoAxesCombined]
];

export default function Sidebar() {
  const role = localStorage.getItem("policyai-role") || "admin";
  return (
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><BrainCircuit size={22}/></div><div><b>PolicyAI</b><small>POLICY INTELLIGENCE</small></div></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{links.map(([to, label, Icon]) => <NavLink end={to === "/"} key={to} to={to} className={({isActive}) => `nav-link ${isActive ? "active" : ""}`}><Icon size={18}/><span>{label}</span></NavLink>)}</nav>
      <div className="sidebar-bottom">
        <div className="security-note"><ShieldCheck size={17}/><div><b>Evidence-first AI</b><small>Answers grounded in policies</small></div></div>
        <label className="role-label">DEMO ACCESS ROLE</label>
        <select value={role} onChange={e => { localStorage.setItem("policyai-role", e.target.value); window.location.reload(); }}>
          <option value="admin">Admin – all documents</option>
          <option value="employee">Employee – public only</option>
        </select>
        <small className="demo-note">Demo role selector; not production authentication.</small>
      </div>
    </aside>
  );
}
