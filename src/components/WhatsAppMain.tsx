import { useState, useEffect, useRef } from "react";

const CONTACTS = [
  {
    id: 1,
    name: "Sarah Johnson 💼",
    avatar: "SJ",
    color: "#d4380d",
    lastMsg: "Can you send the report?",
    time: "10:42 AM",
    unread: 3,
    online: true,
    messages: [
      { from: "them", text: "Hey! Good morning 😊", time: "9:00 AM" },
      { from: "me", text: "Good morning Sarah!", time: "9:01 AM" },
      { from: "them", text: "Did you finish the quarterly report?", time: "9:05 AM" },
      { from: "me", text: "Almost done, just need to add the charts", time: "9:06 AM" },
      { from: "them", text: "Great! No rush, EOD is fine", time: "9:07 AM" },
      { from: "me", text: "👍 Will do!", time: "9:08 AM" },
      { from: "them", text: "Can you send the report?", time: "10:42 AM" },
    ],
  },
  {
    id: 2,
    name: "Mom 👩‍👧",
    avatar: "M",
    color: "#531dab",
    lastMsg: "Call me when you're free ❤️",
    time: "9:18 AM",
    unread: 1,
    online: false,
    messages: [
      { from: "them", text: "Beta, have you eaten?", time: "8:00 AM" },
      { from: "me", text: "Yes mom! 😄", time: "8:02 AM" },
      { from: "them", text: "Good good. Don't forget your vitamins", time: "8:03 AM" },
      { from: "them", text: "Call me when you're free ❤️", time: "9:18 AM" },
    ],
  },
  {
    id: 3,
    name: "Dev Team 🚀",
    avatar: "DT",
    color: "#08979c",
    lastMsg: "Alex: PR merged! 🎉",
    time: "Yesterday",
    unread: 0,
    online: false,
    isGroup: true,
    messages: [
      { from: "them", text: "Alex: Hey team, standup in 5?", time: "Yesterday 9:55 AM" },
      { from: "them", text: "Priya: Sure!", time: "Yesterday 9:56 AM" },
      { from: "me", text: "On my way", time: "Yesterday 9:57 AM" },
      { from: "them", text: "Alex: PR merged! 🎉", time: "Yesterday 11:30 AM" },
    ],
  },
  {
    id: 4,
    name: "Mike Chen",
    avatar: "MC",
    color: "#389e0d",
    lastMsg: "See you at the gym! 💪",
    time: "Yesterday",
    unread: 0,
    online: true,
    messages: [
      { from: "them", text: "Bro you coming to gym today?", time: "Yesterday 5:00 PM" },
      { from: "me", text: "Yeah! What time?", time: "Yesterday 5:02 PM" },
      { from: "them", text: "6pm works?", time: "Yesterday 5:03 PM" },
      { from: "me", text: "Perfect 👌", time: "Yesterday 5:04 PM" },
      { from: "them", text: "See you at the gym! 💪", time: "Yesterday 5:05 PM" },
    ],
  },
  {
    id: 5,
    name: "Pizza Hut 🍕",
    avatar: "PH",
    color: "#c41d7f",
    lastMsg: "Your order is out for delivery!",
    time: "Tuesday",
    unread: 0,
    online: false,
    messages: [
      { from: "them", text: "Thank you for your order!", time: "Tuesday 7:00 PM" },
      { from: "them", text: "Your order is being prepared 🍕", time: "Tuesday 7:05 PM" },
      { from: "them", text: "Your order is out for delivery!", time: "Tuesday 7:30 PM" },
    ],
  },
  {
    id: 6,
    name: "College Friends 🎓",
    avatar: "CF",
    color: "#d48806",
    lastMsg: "Raj: Reunion next month! Who's in?",
    time: "Monday",
    unread: 5,
    online: false,
    isGroup: true,
    messages: [
      { from: "them", text: "Raj: Hey guys long time!!!", time: "Monday 2:00 PM" },
      { from: "them", text: "Priya: Omg hiiii 😭", time: "Monday 2:01 PM" },
      { from: "them", text: "Sam: We need to meet up soon", time: "Monday 2:05 PM" },
      { from: "them", text: "Raj: Reunion next month! Who's in?", time: "Monday 2:10 PM" },
    ],
  },
];

const STATUS_USERS = [
  { name: "My Status", avatar: "ME", color: "#00a884", sub: "Add to my status", isMe: true },
  { name: "Sarah J.", avatar: "SJ", color: "#d4380d", sub: "Today, 10:30 AM" },
  { name: "Mike C.", avatar: "MC", color: "#389e0d", sub: "Today, 9:15 AM" },
  { name: "Mom", avatar: "M", color: "#531dab", sub: "Yesterday, 8:00 PM" },
];

export default function WhatsAppMain() {
  const [activeChat, setActiveChat] = useState<number | null>(1);
  const [activeTab, setActiveTab] = useState<"chats" | "status" | "channels">("chats");
  const [inputMsg, setInputMsg] = useState("");
  const [chats, setChats] = useState(CONTACTS);
  const [search, setSearch] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 50);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat, chats]);

  const activeContact = chats.find((c) => c.id === activeChat);

  const sendMessage = () => {
    if (!inputMsg.trim() || !activeChat) return;
    setChats((prev) =>
      prev.map((c) =>
        c.id === activeChat
          ? {
              ...c,
              lastMsg: inputMsg,
              time: "Just now",
              messages: [...c.messages, { from: "me", text: inputMsg, time: "Just now" }],
            }
          : c
      )
    );
    setInputMsg("");
    // Simulate reply
    setTimeout(() => {
      const replies = [
        "Got it! 👍",
        "Sounds good!",
        "Thanks for letting me know!",
        "Okay 😊",
        "Will do!",
        "Haha 😂",
        "Sure thing!",
      ];
      const reply = replies[Math.floor(Math.random() * replies.length)];
      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChat
            ? {
                ...c,
                lastMsg: reply,
                time: "Just now",
                messages: [...c.messages, { from: "them", text: reply, time: "Just now" }],
              }
            : c
        )
      );
    }, 1500);
  };

  const filteredChats = chats.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const bg = darkMode ? "#111b21" : "#f0f2f5";
  const panelBg = darkMode ? "#1f2c34" : "#ffffff";
  const chatBg = darkMode ? "#0b141a" : "#efeae2";
  const textPrimary = darkMode ? "#e9edef" : "#111b21";
  const textSecondary = darkMode ? "#8696a0" : "#667781";
  const borderColor = darkMode ? "#2a3942" : "#e9edef";
  const hoverBg = darkMode ? "#2a3942" : "#f5f6f6";
  const myMsgBg = darkMode ? "#005c4b" : "#d9fdd3";
  const theirMsgBg = darkMode ? "#202c33" : "#ffffff";

  return (
    <div
      className={`flex h-screen overflow-hidden transition-opacity duration-700 ${fadeIn ? "opacity-100" : "opacity-0"}`}
      style={{ background: bg, fontFamily: "'Segoe UI', Helvetica, Arial, sans-serif" }}
    >
      {/* Left Panel */}
      <div
        className="flex flex-col w-[380px] min-w-[320px] border-r"
        style={{ background: panelBg, borderColor }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3 border-b"
          style={{ borderColor }}
        >
          {/* Avatar */}
          <div className="relative cursor-pointer" onClick={() => setShowProfile(!showProfile)}>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
              style={{ background: "#00a884" }}
            >
              ME
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#25d366] border-2 border-white rounded-full" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              title="Status"
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              style={{ color: textSecondary }}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.8"/>
                <circle cx="12" cy="12" r="3" fill="currentColor"/>
              </svg>
            </button>
            <button
              title="New chat"
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              style={{ color: textSecondary }}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                <path d="M19.005 3.175H4.674C3.642 3.175 3 3.789 3 4.821V21.02l3.544-3.514h12.461c1.033 0 2.064-1.06 2.064-2.093V4.821c-.001-1.032-1.032-1.646-2.064-1.646zm-4.989 9.869H7.041V11.1h6.975v1.944zm3-4H7.041V7.1h9.975v1.944z"/>
              </svg>
            </button>
            <button
              title="Toggle dark mode"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              style={{ color: textSecondary }}
            >
              {darkMode ? (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.65 0-3 1.35-3 3s1.35 3 3 3 3-1.35 3-3-1.35-3-3-3zm1-5V2h-2v2h2zm0 18v-2h-2v2h2zm8-9h-2v2h2v-2zm-18 0H2v2h2v-2zm13.66-7.07-1.41 1.41 1.41 1.42 1.41-1.42-1.41-1.41zM7.76 17.66l-1.41 1.41 1.41 1.42 1.41-1.42-1.41-1.41zM18.36 17.66l-1.41-1.41-1.41 1.42 1.41 1.41 1.41-1.42zM8.34 8.34 6.93 6.93 5.52 8.34l1.41 1.41 1.41-1.41z"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b" style={{ borderColor }}>
          {(["chats", "status", "channels"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="flex-1 py-3 text-xs font-semibold uppercase tracking-wider transition-colors"
              style={{
                color: activeTab === tab ? "#00a884" : textSecondary,
                borderBottom: activeTab === tab ? "3px solid #00a884" : "3px solid transparent",
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Search */}
        {activeTab === "chats" && (
          <div className="px-3 py-2">
            <div
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
              style={{ background: darkMode ? "#2a3942" : "#f0f2f5" }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill={textSecondary}>
                <path d="M15.009 13.805h-.636l-.22-.219a5.184 5.184 0 0 0 1.256-3.386 5.207 5.207 0 1 0-5.207 5.208 5.184 5.184 0 0 0 3.385-1.255l.221.22v.635l4.004 3.999 1.194-1.195-3.997-4.007zm-4.808 0a3.605 3.605 0 1 1 0-7.21 3.605 3.605 0 0 1 0 7.21z"/>
              </svg>
              <input
                type="text"
                placeholder="Search or start new chat"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 bg-transparent text-sm outline-none"
                style={{ color: textPrimary }}
              />
            </div>
          </div>
        )}

        {/* Scroll area */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "chats" &&
            filteredChats.map((contact) => (
              <div
                key={contact.id}
                onClick={() => {
                  setActiveChat(contact.id);
                  setChats((prev) =>
                    prev.map((c) => (c.id === contact.id ? { ...c, unread: 0 } : c))
                  );
                }}
                className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors"
                style={{
                  background: activeChat === contact.id ? (darkMode ? "#2a3942" : "#f0f2f5") : "transparent",
                }}
                onMouseEnter={(e) => {
                  if (activeChat !== contact.id)
                    (e.currentTarget as HTMLDivElement).style.background = hoverBg;
                }}
                onMouseLeave={(e) => {
                  if (activeChat !== contact.id)
                    (e.currentTarget as HTMLDivElement).style.background = "transparent";
                }}
              >
                <div className="relative flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                    style={{ background: contact.color }}
                  >
                    {contact.avatar}
                  </div>
                  {contact.online && (
                    <div className="absolute bottom-0.5 right-0.5 w-3 h-3 bg-[#25d366] border-2 border-white rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-[15px] truncate" style={{ color: textPrimary }}>
                      {contact.name}
                    </span>
                    <span
                      className="text-xs flex-shrink-0 ml-2"
                      style={{ color: contact.unread > 0 ? "#25d366" : textSecondary }}
                    >
                      {contact.time}
                    </span>
                  </div>
                  <div className="flex justify-between items-center mt-0.5">
                    <span className="text-sm truncate" style={{ color: textSecondary }}>
                      {contact.lastMsg}
                    </span>
                    {contact.unread > 0 && (
                      <span className="ml-2 min-w-[20px] h-5 px-1 bg-[#25d366] text-white text-xs rounded-full flex items-center justify-center font-medium flex-shrink-0">
                        {contact.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}

          {activeTab === "status" && (
            <div className="pt-2">
              {STATUS_USERS.map((u, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors hover:opacity-80"
                >
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                      style={{ background: u.color, boxShadow: u.isMe ? "none" : "0 0 0 2.5px #25d366" }}
                    >
                      {u.isMe ? (
                        <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z"/>
                        </svg>
                      ) : u.avatar}
                    </div>
                  </div>
                  <div>
                    <div className="font-medium text-[15px]" style={{ color: textPrimary }}>{u.name}</div>
                    <div className="text-sm" style={{ color: textSecondary }}>{u.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "channels" && (
            <div className="flex flex-col items-center justify-center h-64 gap-3 px-6 text-center">
              <div className="w-16 h-16 rounded-full bg-[#f0f2f5] flex items-center justify-center">
                <svg viewBox="0 0 24 24" width="32" height="32" fill={textSecondary}>
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93V18h-2v1.93c-3.95-.49-7-3.85-7-7.93 0-4.08 3.05-7.44 7-7.93V6h2V4.07c3.95.49 7 3.85 7 7.93 0 4.08-3.05 7.44-7 7.93z"/>
                </svg>
              </div>
              <p className="font-medium" style={{ color: textPrimary }}>Stay updated on topics that matter</p>
              <p className="text-sm" style={{ color: textSecondary }}>Follow channels to get updates in one place.</p>
              <button className="mt-2 px-5 py-2 bg-[#00a884] text-white text-sm font-medium rounded-full hover:bg-[#008f72] transition-colors">
                Find channels
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel - Chat Window */}
      {activeContact ? (
        <div className="flex-1 flex flex-col" style={{ background: chatBg }}>
          {/* Chat pattern background */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          {/* Chat header */}
          <div
            className="relative flex items-center gap-3 px-4 py-3 border-b z-10"
            style={{ background: panelBg, borderColor }}
          >
            <div className="relative">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                style={{ background: activeContact.color }}
              >
                {activeContact.avatar}
              </div>
              {activeContact.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#25d366] border-2 border-white rounded-full" />
              )}
            </div>
            <div className="flex-1">
              <div className="font-semibold text-[15px]" style={{ color: textPrimary }}>
                {activeContact.name}
              </div>
              <div className="text-xs" style={{ color: "#25d366" }}>
                {activeContact.online ? "online" : activeContact.isGroup ? `${Math.floor(Math.random() * 3) + 2} participants` : "last seen today"}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" style={{ color: textSecondary }} title="Video call">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M15 8v8H5V8h10m1-2H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4V7c0-.55-.45-1-1-1z"/>
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" style={{ color: textSecondary }} title="Search">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M15.009 13.805h-.636l-.22-.219a5.184 5.184 0 0 0 1.256-3.386 5.207 5.207 0 1 0-5.207 5.208 5.184 5.184 0 0 0 3.385-1.255l.221.22v.635l4.004 3.999 1.194-1.195-3.997-4.007zm-4.808 0a3.605 3.605 0 1 1 0-7.21 3.605 3.605 0 0 1 0 7.21z"/>
                </svg>
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" style={{ color: textSecondary }} title="Menu">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                  <path d="M12 7a2 2 0 1 0-.001-4.001A2 2 0 0 0 12 7zm0 2a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 9zm0 6a2 2 0 1 0-.001 3.999A2 2 0 0 0 12 15z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-[8%] py-4 relative z-10 space-y-1">
            {activeContact.messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"} mb-1`}>
                <div
                  className="relative max-w-[65%] px-3 py-2 rounded-lg shadow-sm text-sm leading-relaxed"
                  style={{
                    background: msg.from === "me" ? myMsgBg : theirMsgBg,
                    color: textPrimary,
                    borderRadius: msg.from === "me" ? "8px 0 8px 8px" : "0 8px 8px 8px",
                  }}
                >
                  {msg.text}
                  <div className="flex items-center justify-end gap-1 mt-1">
                    <span className="text-[10px]" style={{ color: textSecondary }}>{msg.time}</span>
                    {msg.from === "me" && (
                      <svg viewBox="0 0 16 11" width="16" height="11" fill="#53bdeb">
                        <path d="M11.071.653a.45.45 0 0 0-.63 0l-5.791 5.79-2.12-2.118a.45.45 0 0 0-.63.63l2.434 2.435a.45.45 0 0 0 .63 0l6.107-6.107a.45.45 0 0 0 0-.63zm2.406 0a.45.45 0 0 0-.63 0L6.74 6.76 6.109 6.13a.45.45 0 0 0-.63.63l.944.943a.45.45 0 0 0 .63 0L13.477 1.283a.45.45 0 0 0 0-.63z"/>
                      </svg>
                    )}
                  </div>
                  {/* Tail */}
                  <div
                    className="absolute top-0"
                    style={{
                      [msg.from === "me" ? "right" : "left"]: "-8px",
                      width: 0,
                      height: 0,
                      borderStyle: "solid",
                      borderWidth: msg.from === "me" ? "0 8px 8px 0" : "0 0 8px 8px",
                      borderColor: msg.from === "me"
                        ? `transparent ${myMsgBg} transparent transparent`
                        : `transparent transparent transparent ${theirMsgBg}`,
                      transform: msg.from === "me" ? "none" : "none",
                    }}
                  />
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input bar */}
          <div
            className="relative flex items-center gap-3 px-4 py-3 z-10"
            style={{ background: panelBg }}
          >
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" style={{ color: textSecondary }} title="Emoji">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M9.153 11.603c.795 0 1.44-.88 1.44-1.962s-.645-1.96-1.44-1.96c-.795 0-1.44.88-1.44 1.96s.645 1.965 1.44 1.965zM5.95 12.965c-.027-.307-.132 5.218 6.062 5.218 6.066 0 6.05-5.218 6.05-5.218.027-.307-3.038 2.402-6.067 2.402-3.044-.003-5.952-1.602-6.045-2.402zm11.362-1.362c.79 0 1.43-.88 1.43-1.962s-.64-1.96-1.43-1.96c-.79 0-1.44.88-1.44 1.96s.65 1.965 1.44 1.965zM12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm.004 18c-4.418 0-8-3.58-8-8s3.582-8 8-8c4.416 0 8 3.58 8 8s-3.584 8-8 8z"/>
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" style={{ color: textSecondary }} title="Attach">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                <path d="M1.816 15.556v.002c0 1.502.584 2.912 1.645 3.97a5.58 5.58 0 0 0 3.972 1.64 5.581 5.581 0 0 0 3.972-1.64l9.547-9.548c.769-.768 1.147-1.767 1.058-2.817-.079-.968-.548-1.927-1.319-2.698-1.594-1.592-4.068-1.711-5.517-.262l-7.916 7.915c-.881.881-.792 2.25.214 3.261.959.958 2.423 1.053 3.263.215l5.511-5.512c.28-.28.267-.722.158-.814-.113-.105-.542-.306-.861.012l-5.51 5.512c-.255.255-.793.082-1.105-.23-.313-.312-.489-.854-.23-1.114l7.914-7.915c.913-.915 2.37-.871 3.257.016.416.416.736 1.015.803 1.607.637.551-.031 1.175-.602 1.744l-9.547 9.549a3.97 3.97 0 0 1-2.829 1.171 3.975 3.975 0 0 1-2.83-1.173 3.973 3.973 0 0 1-1.172-2.828c0-1.071.415-2.076 1.172-2.83l7.209-7.223c.37-.368.267-.708.236-.805-.033-.107-.178-.443-.507-.443-.153 0-.3.07-.405.174L3.195 12.726a5.571 5.571 0 0 0-1.379 2.83z"/>
              </svg>
            </button>
            <div
              className="flex-1 rounded-lg px-4 py-2.5 text-sm outline-none"
              style={{ background: darkMode ? "#2a3942" : "#f0f2f5", color: textPrimary }}
            >
              <input
                type="text"
                placeholder="Type a message"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="w-full bg-transparent outline-none"
                style={{ color: textPrimary }}
              />
            </div>
            <button
              onClick={sendMessage}
              className="p-2.5 rounded-full transition-colors"
              style={{ background: "#00a884", color: "white" }}
              title="Send"
            >
              {inputMsg.trim() ? (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                  <path d="M1.101 21.757 23.8 12.028 1.101 2.3l.011 7.912 13.623 1.816-13.623 1.817-.011 7.912z"/>
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="white">
                  <path d="M11.999 14.942c2.001 0 3.531-1.53 3.531-3.531V4.35c0-2.001-1.53-3.531-3.531-3.531S8.469 2.35 8.469 4.35v7.061c0 2.001 1.53 3.531 3.53 3.531zm6.238-3.53c0 3.531-2.942 6.002-6.237 6.002s-6.237-2.471-6.237-6.002H3.761c0 4.001 3.178 7.297 7.061 7.885v3.884h2.354v-3.884c3.884-.588 7.062-3.884 7.062-7.885h-2.001z"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      ) : (
        /* No chat selected */
        <div
          className="flex-1 flex flex-col items-center justify-center gap-4"
          style={{ background: chatBg }}
        >
          <div className="w-20 h-20 rounded-full bg-[#00a884] flex items-center justify-center">
            <svg viewBox="0 0 40 40" width="48" height="48">
              <path fill="white" d="M20 3.5C10.9 3.5 3.5 10.9 3.5 20c0 2.9.77 5.6 2.12 7.96L3.5 36.5l8.7-2.09A16.42 16.42 0 0020 36.5c9.1 0 16.5-7.4 16.5-16.5S29.1 3.5 20 3.5zm0 30.3a13.7 13.7 0 01-7-1.92l-.5-.3-5.17 1.27 1.3-5-.32-.52A13.72 13.72 0 016.2 20c0-7.6 6.2-13.8 13.8-13.8S33.8 12.4 33.8 20 27.6 33.8 20 33.8z"/>
            </svg>
          </div>
          <h2 className="text-[32px] font-light" style={{ color: textPrimary }}>
            WhatsApp Web
          </h2>
          <p className="text-sm text-center max-w-sm leading-relaxed" style={{ color: textSecondary }}>
            Send and receive messages without keeping your phone online.<br />
            Use WhatsApp on up to 4 linked devices and 1 phone at the same time.
          </p>
          <div className="flex items-center gap-2 mt-4 text-xs" style={{ color: textSecondary }}>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4l5 2.18V11c0 3.5-2.33 6.79-5 7.93C9.33 17.79 7 14.5 7 11V7.18L12 5z"/>
            </svg>
            End-to-end encrypted
          </div>
        </div>
      )}
    </div>
  );
}
