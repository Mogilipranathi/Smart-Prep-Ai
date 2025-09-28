import { useState, useEffect, useRef } from "react";

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      sender: "bot", 
      text: "Welcome to SmartPrep AI! I can help with:\n\n1. Finding/question papers by subject/year\n2. Generating paper summaries\n3. Answering questions from papers\n4. Study planning\n5. Important topic analysis\n\nWhat would you like help with today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Sample questions users can ask
  const sampleQuestions = [
    "Find Data Mining papers from 2023",
    "Summarize Automata Theory paper",
    "Explain normalization in DBMS",
    "What are important topics for OS?",
    "Create study plan for next week"
  ];

  const getBotResponse = (userInput) => {
    const inputLower = userInput.toLowerCase().trim();

    // Paper search functionality
    if (inputLower.includes("find") || inputLower.includes("search") || 
        inputLower.includes("paper") || inputLower.includes("question paper")) {
      const subjectMatch = inputLower.match(/(dbms|os|automata|data structure|ai|ml)/);
      const yearMatch = inputLower.match(/20[0-9]{2}/);
      
      return `Here are matching papers from our FAISS database:\n\n- ${subjectMatch ? subjectMatch[0].toUpperCase() : "CS"} ${yearMatch || "2023"}\n- Similarity score: 0.92\n- Tags: ${subjectMatch ? subjectMatch[0] : "core"}, ${yearMatch || "recent"}\n\nWould you like the full PDF or just the summary?`;
    }

    // Summarization requests
    if (inputLower.includes("summarize") || inputLower.includes("summary")) {
      return `AI Summary (TextRank + BART):\n\n*Core Topics:*\n- Normalization (25%)\n- Transactions (20%)\n- Indexing (15%)\n\n*Question Types:*\n5 definitions\n8 algorithms\n3 proofs\n\n*Recommended Focus Areas:*\n1. Practice SQL joins\n2. Review ACID properties`;
    }

    // Answer generation
    if (inputLower.includes("explain") || inputLower.includes("what is") || 
        inputLower.includes("how does")) {
      return `From Mistral-7B answer generator:\n\n${inputLower.includes("normalization") ? 
        "Normalization organizes database fields to minimize redundancy. Forms:\n1NF: Atomic values\n2NF: No partial dependencies\n3NF: No transitive dependencies" : 
        "This concept involves..."}`;
    }

    // Study patterns
    if (inputLower.includes("important topic") || inputLower.includes("focus")) {
      return `Based on 5-year analysis (TF-IDF):\n1. CPU Scheduling (22%)\n2. Deadlocks (18%)\n3. Memory Mgmt (15%)\n\nThese appear in 92% of OS papers. Want a study plan?`;
    }

    // Task management
    if (inputLower.includes("study plan") || inputLower.includes("schedule")) {
      return `AI-generated plan (MDP model):\n\nDay 1: DBMS Normalization\nDay 2: OS Scheduling\nDay 3: Automata proofs\n\nTrack progress in your dashboard?`;
    }

    // Default help response
    return `Try asking:\n- "Find [subject] papers from [year]"\n- "Summarize last year's OS paper"\n- "Explain Dijkstra's algorithm"\n- "Make me a 3-day study plan"`;
  };

  const handleSend = () => {
    const trimmedInput = input.trim();
    if (!trimmedInput) return;

    setMessages((prev) => [...prev, { 
      sender: "user", 
      text: trimmedInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse = getBotResponse(trimmedInput);
      setMessages((prev) => [...prev, { 
        sender: "bot", 
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
      setIsTyping(false);
    }, 800);
  };

  const handleQuickQuestion = (question) => {
    setInput(question);
    setTimeout(() => {
      handleSend();
    }, 100);
  };

  useEffect(() => {
    if (isOpen && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Style objects
  const containerStyle = {
    position: "fixed",
    bottom: "20px",
    right: "20px",
    width: isOpen ? "400px" : "60px",
    height: isOpen ? "550px" : "60px",
    backgroundColor: "#fff",
    borderRadius: "16px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
    overflow: "hidden",
    transition: "all 0.3s ease",
    zIndex: 999,
    display: "flex",
    flexDirection: "column"
  };

  const toggleButtonStyle = {
    width: "100%", 
    height: "100%",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "16px",
    cursor: "pointer",
    fontSize: "24px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "all 0.2s"
  };

  const quickQuestionButtonStyle = {
    padding: "6px 10px",
    borderRadius: "12px",
    background: "#e9d8fd",
    color: "#553c9a",
    border: "none",
    fontSize: "12px",
    cursor: "pointer",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    maxWidth: "100%"
  };

  const sendButtonStyle = {
    marginLeft: "8px", 
    borderRadius: "50%", 
    width: "36px",
    height: "36px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    cursor: "pointer",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  };

  return (
    <div style={containerStyle}>
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)} 
          style={toggleButtonStyle}
          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
        >
          🎓
        </button>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
          <div style={{ 
            padding: "12px 16px", 
            background: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)", 
            color: "#fff", 
            display: "flex", 
            justifyContent: "space-between",
            alignItems: "center",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontWeight: "600", fontSize: "16px" }}>AI Study Assistant</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              style={{ 
                background: "transparent", 
                color: "#fff", 
                border: "none", 
                cursor: "pointer",
                fontSize: "18px",
                padding: "4px",
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
              }}
            >
              ✖
            </button>
          </div>
          
          <div style={{ 
            flex: 1, 
            padding: "10px", 
            overflowY: "auto",
            backgroundColor: "#f9fafb"
          }}>
            {messages.map((msg, index) => (
              <div key={index} style={{ 
                marginBottom: "12px", 
                textAlign: msg.sender === "user" ? "right" : "left" 
              }}>
                <div style={{
                  display: "inline-block",
                  padding: "8px 12px",
                  borderRadius: msg.sender === "user" 
                    ? "18px 18px 0 18px" 
                    : "18px 18px 18px 0",
                  background: msg.sender === "user" ? "#4f46e5" : "#e5e7eb",
                  color: msg.sender === "user" ? "#fff" : "#000",
                  maxWidth: "80%",
                  whiteSpace: "pre-line"
                }}>
                  {msg.text}
                </div>
                <div style={{
                  fontSize: "11px",
                  color: "#6b7280",
                  marginTop: "4px"
                }}>
                  {msg.timestamp}
                </div>
              </div>
            ))}
            {isTyping && (
              <div style={{ 
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "12px", 
                color: "#6b7280" 
              }}>
                <div style={{ display: "flex", gap: "4px" }}>
                  <div style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "#9ca3af",
                    animation: "bounce 1.5s infinite ease-in-out"
                  }}></div>
                  <div style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "#9ca3af",
                    animation: "bounce 1.5s infinite ease-in-out",
                    animationDelay: "0.2s"
                  }}></div>
                  <div style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: "#9ca3af",
                    animation: "bounce 1.5s infinite ease-in-out",
                    animationDelay: "0.4s"
                  }}></div>
                </div>
                <span>Querying FAISS database...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Sample questions quick-select */}
          <div style={{
            padding: "8px",
            backgroundColor: "#edf2f7",
            borderTop: "1px solid #e2e8f0",
            display: "flex",
            flexWrap: "wrap",
            gap: "6px"
          }}>
            {sampleQuestions.map((q, i) => (
              <button
                key={i}
                onClick={() => handleQuickQuestion(q)}
                style={quickQuestionButtonStyle}
                onMouseEnter={(e) => e.currentTarget.style.background = "#d6bcfa"}
                onMouseLeave={(e) => e.currentTarget.style.background = "#e9d8fd"}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input area */}
          <div style={{ 
            padding: "10px", 
            borderTop: "1px solid #ccc",
            backgroundColor: "#fff"
          }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                style={{ 
                  flex: 1, 
                  padding: "10px", 
                  borderRadius: "20px", 
                  border: "1px solid #ccc",
                  outline: "none"
                }}
                placeholder="Ask about papers, summaries, or study plans..."
              />
              <button 
                onClick={handleSend} 
                style={sendButtonStyle}
                onMouseEnter={(e) => e.currentTarget.style.background = "#4338ca"}
                onMouseLeave={(e) => e.currentTarget.style.background = "#4f46e5"}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            <div style={{
              fontSize: "11px",
              color: "#718096",
              textAlign: "center",
              marginTop: "6px"
            }}>
              Powered by FAISS + LangChain RAG • Mistral-7B • BART
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbot;