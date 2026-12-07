import { Bell, Search, Sparkles } from "lucide-react";

export default function Navbar() {
  return (
    <header className="topbar">
      <div className="mobile-brand"><Sparkles size={19}/> PolicyAI</div>
      <div className="breadcrumb">Workspace <span>/</span> Policy Intelligence</div>
      <div className="top-actions">
        <div className="top-search"><Search size={16}/><span>Search workspace</span><kbd>⌘ K</kbd></div>
        <button className="icon-button" aria-label="Notifications"><Bell size={18}/></button>
        <div className="avatar">PA</div>
      </div>
    </header>
  );
}
