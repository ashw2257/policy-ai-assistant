import { GitCompareArrows } from "lucide-react";
import ComparisonPanel from "../components/ComparisonPanel";

export default function CompareDocuments() {
  return <div className="page"><div className="page-heading"><div><div className="eyebrow">CLAUSE ANALYSIS</div><h1>Compare policies</h1><p>Identify supported differences between two policy documents or versions.</p></div><div className="grounded-pill"><GitCompareArrows size={15}/> Evidence-based comparison</div></div><ComparisonPanel/></div>;
}
