import React, { useState } from "react";
import axios from "axios";

const App = () => {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const handleSend = async () => {
    if (!message) return;

    try {
      const res = await axios.post("http://localhost:5000/api/chat", {
        message,
      });
      setResponse(res.data);
    } catch (error) {
      console.error("Error sending message:", error);
      setResponse("Error getting response. Try again.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="bg-white shadow-lg rounded-lg p-6 w-full max-w-lg">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
          🏥 Medical Chatbot
        </h2>
        <textarea
          className="border border-gray-300 rounded-md p-3 w-full text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-32"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your health query..."
        />
        <button
          onClick={handleSend}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 mt-3 rounded-lg transition duration-300"
        >
          Send Message
        </button>
        {response && (
          <div className="mt-4 p-4 bg-gray-100 border-l-4 border-blue-500 rounded-md">
            <strong className="text-gray-800">💬 AI Response:</strong>{" "}
            <span className="text-gray-700">{response}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
