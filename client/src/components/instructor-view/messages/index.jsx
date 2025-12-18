import { useEffect, useState } from "react";
import axios from "axios";

function MessagesPage() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch all messages from backend
  const getAllMessages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/messages");
      setMessages(res.data.data); // ✅ backend returns { success, data: [...] }
    } catch (error) {
      console.error("Error fetching messages:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllMessages();
  }, []);

  if (loading) {
    return <p className="p-6 text-gray-600">Loading messages...</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">All Messages</h2>

      {messages.length === 0 ? (
        <p className="text-gray-600">No messages found.</p>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className="border rounded-lg p-4 shadow-sm bg-white"
            >
              <p className="font-semibold">{msg.subject}</p>
              <p className="text-sm text-gray-700">{msg.message}</p>
              <p className="text-sm mt-2 text-gray-500">
                From: <span className="font-medium">{msg.name}</span> (
                {msg.email})
              </p>
              <p className="text-xs text-gray-400">
                {new Date(msg.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MessagesPage;
