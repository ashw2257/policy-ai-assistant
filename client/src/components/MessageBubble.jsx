import { Bot, User, ThumbsUp, ThumbsDown, AlertTriangle } from "lucide-react";
import CitationCard from "./CitationCard";

export default function MessageBubble({ message, onFeedback }) {
  const assistant = message.role === "assistant";
  return <div className={`message ${assistant ? "assistant" : "user"}`}>
    <div className={`message-avatar ${assistant ? "bot" : "human"}`}>{assistant ? <Bot size={17}/> : <User size={17}/>}</div>
    <div className="message-body">
      <div className="message-author">{assistant ? "PolicyAI Assistant" : "You"} <span>{message.createdAt ? new Date(message.createdAt).toLocaleTimeString([], {hour:"2-digit", minute:"2-digit"}) : "Just now"}</span></div>
      <div className="message-text">{message.content}</div>
      {message.warnings?.map((w, i) => <div className="alert warning" key={i}><AlertTriangle size={15}/>{w}</div>)}
      {message.citations?.length > 0 && <div className="citations"><b className="tiny uppercase">Sources used</b>{message.citations.map((c, i) => <CitationCard key={c.chunkId || i} citation={c}/>)}</div>}
      {assistant && onFeedback && <div className="feedback-actions"><button onClick={() => onFeedback(message, "Helpful")}><ThumbsUp size={14}/> Helpful</button><button onClick={() => onFeedback(message, "Not helpful")}><ThumbsDown size={14}/> Not helpful</button></div>}
    </div>
  </div>;
}
