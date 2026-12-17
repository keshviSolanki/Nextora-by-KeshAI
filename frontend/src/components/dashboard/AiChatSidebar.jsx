import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Paperclip, Send } from "lucide-react";
import UserAvatar from "../shared/UserAvatar";

const AiChatSidebar = ({ isOpen, onClose, user }) => {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "user",
      text: "What skills do I need to improve for backend developer roles?",
      time: "1:15 PM",
    },
    {
      id: 2,
      sender: "ai",
      structured: true,
      time: "1:15 PM",
    },
  ]);

  const sendMsg = (preset) => {
    const text = (preset || input).trim();
    if (!text) return;
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "user", text, time: now },
    ]);
    if (!preset) setInput("");

    setTimeout(() => {
      let reply =
        "Based on your profile in Python, React, and PostgreSQL, you're a 95% match for Software Engineer roles.";
      if (text.toLowerCase().includes("practice")) {
        reply =
          "Practice Question: How do you optimize PostgreSQL indexing for fast multi-filter job search queries?";
      } else if (text.toLowerCase().includes("resume")) {
        reply =
          "Resume Tip: Put your FastAPI + React full-stack projects and measurable latency/user metrics at the top.";
      }
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, sender: "ai", text: reply, time: now },
      ]);
    }, 450);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
          className="fixed inset-y-2.5 right-2.5 z-40 w-[92vw] sm:w-[410px] lg:static lg:z-10 lg:w-[32%] lg:min-w-[380px] lg:max-w-[470px] h-[calc(100vh-1.25rem)] shrink-0 rounded-[1.5rem] border border-[#E5E5E2] bg-white shadow-[0_18px_45px_rgba(27,27,27,0.08)] flex flex-col overflow-hidden"
        >
          {/* Vintage Black Header */}
          <div className="bg-[#1B1B1B] px-5 py-3.5 text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fb852b] text-white shadow-xs">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-extrabold leading-tight">
                  Nextora AI Assistant
                </h3>
                <p className="text-[11px] text-[#D4D4D1]">
                  Your career companion ✨
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              aria-label="Close AI Chat Sidebar"
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20 transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Independently Scrollable Conversation Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs bg-[#F9F9F8]">
            {messages.map((m) =>
              m.sender === "user" ? (
                <div key={m.id} className="flex items-start justify-end gap-2">
                  <div className="max-w-[82%] rounded-2xl rounded-tr-sm bg-[#262626] px-3.5 py-2.5 text-white">
                    <p className="leading-relaxed">{m.text}</p>
                    <p className="mt-1 text-right text-[10px] text-[#fb852b]">
                      {m.time} ✓✓
                    </p>
                  </div>
                  <UserAvatar
                    user={user}
                    sizeClass="h-7 w-7"
                    textClass="text-[11px]"
                    bgClass="bg-[#fb852b] text-white"
                    singleInitial
                  />
                </div>
              ) : (
                <div key={m.id} className="flex items-start gap-2">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1B1B1B] text-[#fb852b] mt-0.5">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="flex-1 rounded-2xl rounded-tl-sm border border-[#E5E5E2] bg-white p-3.5 text-[#2E2E2E] shadow-2xs space-y-2.5">
                    {m.structured ? (
                      <>
                        <p className="font-semibold text-[#1B1B1B] leading-relaxed">
                          Great question! For backend developer roles, here are
                          the key skills:
                        </p>
                        <div>
                          <p className="font-bold text-[#1B1B1B]">
                            &lt;/&gt; Core Skills
                          </p>
                          <ul className="mt-0.5 list-disc pl-4 space-y-0.5 text-[#6B6B66]">
                            <li>Python / Java</li>
                            <li>FastAPI / Django</li>
                            <li>REST APIs</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-bold text-[#D96511]">
                            🗄️ Databases
                          </p>
                          <ul className="mt-0.5 list-disc pl-4 space-y-0.5 text-[#6B6B66]">
                            <li>PostgreSQL, MySQL</li>
                            <li>Database Design</li>
                          </ul>
                        </div>
                        <div>
                          <p className="font-bold text-[#262626]">🔧 Tools</p>
                          <ul className="mt-0.5 list-disc pl-4 space-y-0.5 text-[#6B6B66]">
                            <li>Git, Docker</li>
                            <li>Cloud (AWS/GCP)</li>
                          </ul>
                        </div>
                        <div className="rounded-xl bg-[#FFF5EC] p-2.5 text-[11px] text-[#1B1B1B] border border-[#FBD3B3] leading-relaxed">
                          💡 Based on your profile, you&apos;re strong in{" "}
                          <b>Python, React & PostgreSQL</b>. Focus next on
                          FastAPI and system design.
                        </div>
                      </>
                    ) : (
                      <p className="leading-relaxed">{m.text}</p>
                    )}
                    <p className="text-[10px] text-[#8A8A84]">{m.time}</p>
                  </div>
                </div>
              ),
            )}
          </div>

          {/* Fixed Bottom: Suggested Prompts + Input */}
          <div className="border-t border-[#E5E5E2] bg-white p-3.5 space-y-2.5 shrink-0">
            <div className="flex flex-wrap gap-1.5">
              {[
                "Show me matching jobs",
                "Give me practice questions",
                "Resume tips",
              ].map((chip) => (
                <button
                  key={chip}
                  onClick={() => sendMsg(chip)}
                  className="rounded-full border border-[#E2E2DF] bg-[#F4F4F2] px-2.5 py-1 text-[11px] font-semibold text-[#262626] hover:border-[#fb852b] hover:bg-[#FFF5EC] transition cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMsg();
              }}
              className="flex items-center gap-2 rounded-xl border border-[#DCDCD8] bg-[#F6F6F4] px-3 py-1.5 focus-within:border-[#fb852b] focus-within:bg-white"
            >
              <Paperclip className="h-4 w-4 text-[#737370] shrink-0" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about jobs, skills or assessments..."
                className="flex-1 bg-transparent text-xs text-[#1B1B1B] placeholder:text-[#8A8A84] focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fb852b] text-white shadow-2xs hover:bg-[#e5731d] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default AiChatSidebar;
