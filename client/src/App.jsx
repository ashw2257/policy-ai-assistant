import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import UploadDocuments from "./pages/UploadDocuments";
import Documents from "./pages/Documents";
import ChatPage from "./pages/ChatPage";
import CompareDocuments from "./pages/CompareDocuments";
import AuditLogs from "./pages/AuditLogs";
import Evaluation from "./pages/Evaluation";

function Shell() {
  return <div className="app-shell"><Sidebar/><div className="main-shell"><Navbar/><main className="content"><Routes>
    <Route path="/" element={<Dashboard/>}/>
    <Route path="/upload" element={<UploadDocuments/>}/>
    <Route path="/documents" element={<Documents/>}/>
    <Route path="/chat" element={<ChatPage/>}/>
    <Route path="/compare" element={<CompareDocuments/>}/>
    <Route path="/audit" element={<AuditLogs/>}/>
    <Route path="/evaluation" element={<Evaluation/>}/>
    <Route path="*" element={<Dashboard/>}/>
  </Routes></main><footer className="footer">PolicyAI · Evidence-first policy intelligence <span>Hackathon prototype</span></footer></div></div>;
}

export default function App() { return <BrowserRouter><Shell/></BrowserRouter>; }
