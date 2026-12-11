import { useEffect, useRef, useState } from "react";
import { restaurant as r, chatbotSuggestions } from "./config/restaurant.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const md = (t) => esc(t)
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
  .replace(/^\s*[-*] (.+)$/gm, "<li>$1</li>")
  .replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`)
  .replace(/\n/g, "<br/>");

const greeting = { role: "assistant", content: `Namaste! I'm the ${r.name} assistant. Ask me about the menu, timings, offers or booking a table. Hindi/Hinglish bhi chalega!` };

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy, open]);

  const send = async (text) => {
    const t = text.trim().slice(0, 500);
    if (!t || busy) return;
    const next = [...msgs, { role: "user", content: t }];
    setMsgs(next); setInput(""); setBusy(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((m) => !m.error).slice(-8) }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setMsgs([...next, { role: "assistant", content: data.reply }]);
    } catch (e) {
      setMsgs([...next, { role: "assistant", error: true, content: `${e.message} You can also call ${r.phone}.` }]);
    } finally { setBusy(false); }
  };

  return (
    <>
      <button className="fab bot" onClick={() => setOpen(!open)} aria-label={open ? "Close chat" : "Open chat"}>{open ? "×" : "✦"}</button>
      <section className={`chat ${open ? "open" : ""}`} aria-hidden={!open} aria-label="Restaurant assistant">
        <header><span className="av">✦</span><div><b>{r.name}</b><small>AI assistant</small></div>
          <button onClick={() => setMsgs([greeting])} title="Clear conversation">Clear</button></header>
        <div className="msgs" aria-live="polite">
          {msgs.map((m, i) => <div key={i} className={`m ${m.role} ${m.error ? "err" : ""}`} dangerouslySetInnerHTML={{ __html: md(m.content) }} />)}
          {busy && <div className="m assistant typing"><i /><i /><i /></div>}
          {msgs.length === 1 && <div className="sugg">{chatbotSuggestions.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>}
          <div ref={end} />
        </div>
        <form onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Type your question…" aria-label="Message" disabled={busy} />
          <button disabled={busy || !input.trim()} aria-label="Send">➤</button>
        </form>
      </section>
    </>
  );
}
