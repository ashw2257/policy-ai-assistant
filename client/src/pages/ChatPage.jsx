import { MessageSquareText } from "lucide-react";
import ChatWindow from "../components/ChatWindow";

export default function ChatPage() {
  return <div className="page chat-page"><div className="page-heading compact-heading"><div><div className="eyebrow">DOCUMENT-GROUNDED ASSISTANT</div><h1>AI Policy Chat</h1><p>Ask questions and get answers with traceable policy evidence.</p></div><div className="grounded-pill"><MessageSquareText size={15}/> Grounded answers</div></div><ChatWindow/></div>;
}
