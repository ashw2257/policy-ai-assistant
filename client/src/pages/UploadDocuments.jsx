import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import FileUpload from "../components/FileUpload";

export default function UploadDocuments() {
  const navigate = useNavigate();
  return <div className="page narrow-page"><button className="back-button" onClick={() => navigate("/")}><ArrowLeft size={15}/> Back to dashboard</button><div className="page-heading"><div><div className="eyebrow">DOCUMENT INGESTION</div><h1>Upload documents</h1><p>Add policy documents to your searchable knowledge base.</p></div></div><FileUpload onUploaded={() => navigate("/documents")}/><div className="info-strip"><ShieldCheck size={18}/><div><b>Your documents stay within your workspace</b><p>Only documents your selected demo role can access are included in retrieval. Do not upload confidential production data to this demo.</p></div></div></div>;
}
