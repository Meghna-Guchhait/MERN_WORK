
// import { useState } from "react";

// function Chatbox() {

//     const [open, setOpen] = useState(false);
//     const [input, setInput] = useState("");
//     const [loading, setLoading] = useState(false);

//     const [messages, setMessages] = useState([
//         {
//             role: "assistant",
//             content: "Hello! Welcome to LifeDrop. How can I help you?"
//         }
//     ]);

//     const sendMessage = async () => {

//         if (input.trim() === "" || loading) return;

//         const userMessage = {
//             role: "user",
//             content: input
//         };

//         const updatedMessages = [...messages, userMessage];

//         setMessages(updatedMessages);
//         setInput("");
//         setLoading(true);

//         try {

//             const response = await fetch(
//                 "http://localhost:4000/ai/chat",
//                 {
//                     method: "POST",
//                     headers: {
//                         "Content-Type": "application/json"
//                     },
//                     body: JSON.stringify({
//                         messages: updatedMessages
//                     })
//                 }
//             );

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.message);
//             }

//             setMessages([
//                 ...updatedMessages,
//                 {
//                     role: "assistant",
//                     content: data.reply
//                 }
//             ]);

//         } catch (error) {

//             console.log(error);

//             setMessages([
//                 ...updatedMessages,
//                 {
//                     role: "assistant",
//                     content: "Sorry! Something went wrong."
//                 }
//             ]);

//         } finally {
//             setLoading(false);
//         }
//     };

//     return (

//         <div style={{
//             position: "fixed",
//             bottom: "20px",
//             right: "20px"
//         }}>

//             {open && (

//                 <div style={{
//                     width: "300px",
//                     height: "400px",
//                     background: "white",
//                     border: "1px solid gray",
//                     borderRadius: "8px",
//                     display: "flex",
//                     flexDirection: "column",
//                     marginBottom: "10px"
//                 }}>

//                     <div style={{
//                         background: "green",
//                         color: "white",
//                         padding: "12px"
//                     }}>
//                         <b>LifeDrop Chatbot</b>
//                     </div>

//                     <div style={{
//                         flex: 1,
//                         padding: "10px",
//                         overflowY: "auto"
//                     }}>

//                         {messages.map((msg, index) => (

//                             <p key={index} style={{
//                                 background: msg.role === "user"
//                                     ? "#dcfce7"
//                                     : "#eeeeee",
//                                 padding: "8px",
//                                 borderRadius: "5px"
//                             }}>
//                                 {msg.content}
//                             </p>

//                         ))}

//                         {loading && <p>Typing...</p>}

//                     </div>

//                     <div style={{
//                         display: "flex",
//                         padding: "8px",
//                         gap: "5px"
//                     }}>

//                         <input
//                             type="text"
//                             placeholder="Type message..."
//                             value={input}
//                             onChange={(e) => setInput(e.target.value)}
//                             onKeyDown={(e) => {
//                                 if (e.key === "Enter") sendMessage();
//                             }}
//                             style={{
//                                 flex: 1,
//                                 minWidth: 0,
//                                 padding: "8px"
//                             }}
//                         />

//                         <button
//                             onClick={sendMessage}
//                             disabled={loading || !input.trim()}
//                             style={{
//                                 background: "green",
//                                 color: "white",
//                                 border: "none",
//                                 padding: "8px",
//                                 cursor: "pointer"
//                             }}
//                         >
//                             Send
//                         </button>

//                     </div>

//                 </div>

//             )}

//             <button
//                 onClick={() => setOpen(!open)}
//                 style={{
//                     background: "green",
//                     color: "white",
//                     border: "none",
//                     borderRadius: "50%",
//                     width: "50px",
//                     height: "50px",
//                     fontSize: "22px",
//                     cursor: "pointer"
//                 }}
//             >
//                 {open ? "X" : "💬"}
//             </button>

//         </div>

//     );
// }

// export default Chatbox;








import { useState } from "react";

function Chatbox() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! Welcome to LifeDrop. How can I help you today? ❤️"
    }
  ]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { role: "user", content: input };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:4000/ai/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: updatedMessages
        })
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.reply }
      ]);

    } catch (error) {
      setMessages([
        ...updatedMessages,
        {
          role: "assistant",
          content: "Sorry! Something went wrong. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      bottom: "25px",
      right: "25px",
      zIndex: 1000,
      fontFamily: "Arial, sans-serif"
    }}>

      {open && (
        <div style={{
          width: "340px",
          height: "460px",
          background: "#ffffff",
          borderRadius: "18px",
          boxShadow: "0 8px 30px rgba(0,0,0,0.18)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          marginBottom: "15px"
        }}>

          {/* Header */}
          <div style={{
            background: "linear-gradient(135deg, #087f5b, #20b486)",
            color: "white",
            padding: "18px",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}>
            <span style={{ fontSize: "28px" }}>❤️</span>

            <div>
              <h3 style={{ margin: 0 }}>LifeDrop AI</h3>
              <small>Here to help you</small>
            </div>
          </div>

          {/* Messages */}
          <div style={{
            flex: 1,
            padding: "15px",
            overflowY: "auto",
            background: "#f4faf7"
          }}>
            {messages.map((msg, index) => (
              <div key={index} style={{
                display: "flex",
                justifyContent:
                  msg.role === "user" ? "flex-end" : "flex-start",
                marginBottom: "12px"
              }}>
                <div style={{
                  maxWidth: "80%",
                  padding: "11px 14px",
                  borderRadius: "14px",
                  background:
                    msg.role === "user" ? "#0b946e" : "#ffffff",
                  color: msg.role === "user" ? "white" : "#333",
                  boxShadow: "0 2px 5px rgba(0,0,0,0.07)",
                  fontSize: "14px",
                  lineHeight: "1.5"
                }}>
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <p style={{ color: "#777", fontSize: "13px" }}>
                LifeDrop AI is typing...
              </p>
            )}
          </div>

          {/* Input */}
          <div style={{
            display: "flex",
            padding: "12px",
            gap: "8px",
            borderTop: "1px solid #eee",
            background: "white"
          }}>
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") sendMessage();
              }}
              style={{
                flex: 1,
                minWidth: 0,
                padding: "11px",
                border: "1px solid #ddd",
                borderRadius: "20px",
                outline: "none",
                fontSize: "13px"
              }}
            />

            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              style={{
                background: "#0b946e",
                color: "white",
                border: "none",
                borderRadius: "20px",
                padding: "10px 16px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "50%",
          border: "none",
          background: "linear-gradient(135deg, #087f5b, #20b486)",
          color: "white",
          fontSize: "26px",
          cursor: "pointer",
          boxShadow: "0 5px 15px rgba(0,0,0,0.2)"
        }}
      >
        {open ? "✕" : "💬"}
      </button>

    </div>
  );
}

export default Chatbox;

