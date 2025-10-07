import { useState } from "react";
import { Send, Smile, Paperclip, User } from "lucide-react";

export default function MessagesPage() {
  const [messages, setMessages] = useState([
    { id: 1, sender: "Awa", text: "Bonjour 👋, comment avancer le projet ?", mine: false },
    { id: 2, sender: "Moi", text: "Salut Awa ! On avance bien, merci.", mine: true },
    { id: 3, sender: "Awa", text: "Parfait, hâte de voir la démo 🎉", mine: false },
  ]);

  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: "Moi", text: newMessage, mine: true }]);
    setNewMessage("");
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
      {/* === Sidebar contacts === */}
      <aside className="w-64 border-r border-gray-200 bg-gray-50 p-4 flex flex-col">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Conversations</h2>
        <ul className="space-y-2">
          {["Awa", "Ibrahim", "Fatoumata", "Moussa"].map((name) => (
            <li
              key={name}
              className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer transition"
            >
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                {name[0]}
              </div>
              <span className="text-sm font-medium text-gray-700">{name}</span>
            </li>
          ))}
        </ul>
      </aside>

      {/* === Zone de chat === */}
      <section className="flex-1 flex flex-col">
        {/* Header conversation */}
        <div className="h-14 border-b border-gray-200 flex items-center px-4 bg-gray-50">
          <User size={20} className="text-gray-400 mr-2" />
          <span className="font-medium text-gray-700">Awa</span>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex ${m.mine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-2xl text-sm shadow
                  ${m.mine
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-gray-100 text-gray-800 rounded-bl-none"}`}
              >
                {m.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSend}
          className="h-16 border-t border-gray-200 flex items-center gap-2 px-4 bg-white"
        >
          <button type="button" className="text-gray-500 hover:text-blue-500">
            <Smile size={20} />
          </button>
          <button type="button" className="text-gray-500 hover:text-blue-500">
            <Paperclip size={20} />
          </button>
          <input
            type="text"
            placeholder="Écrire un message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white rounded-full p-2 hover:bg-blue-700 transition"
          >
            <Send size={18} />
          </button>
        </form>
      </section>
    </div>
  );
}
