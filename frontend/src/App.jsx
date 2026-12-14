import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import ChatInput from "./components/ChatInput";
import { uploadDocument, askQuestion } from "./services/api";

function App() {
  const [messages, setMessages] = useState([]);
  const [document, setDocument] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [thinking, setThinking] = useState(false);

  const handleUpload = async (file) => {
    setUploading(true);
    setError("");

    try {
      const data = await uploadDocument(file);

      setDocument(data);
      setMessages([]);

    } catch (err) {
      console.error(err);
      setError("Failed to upload PDF. Please try again.");

    } finally {
      setUploading(false);
    }
  };

  const handleSend = async (question) => {
  if (!document || thinking || uploading) return;

  setError("");
  setThinking(true);

  const userMessage = {
    id: crypto.randomUUID(),
    role: "user",
    content: question,
  };

  setMessages((prev) => [...prev, userMessage]);

  try {
    const data = await askQuestion(
      question,
      document.document_id
    );

    const aiMessage = {
      id: crypto.randomUUID(),
      role: "assistant",
      content: data.answer,
      sources: data.sources,
    };

    setMessages((prev) => [...prev, aiMessage]);

  } catch (err) {
    console.error(err);
    setError("Failed to generate answer. Please try again.");

  } finally {
    setThinking(false);
  }
};

  return (
    <div className="flex h-screen bg-slate-950 text-white overflow-hidden">

      <Sidebar
        document={document}
        onUpload={handleUpload}
        uploading={uploading || thinking}
      />

      <main className="flex-1 min-w-0 flex flex-col">

        <header className="border-b border-slate-800 px-6 py-4">
          <h2 className="text-lg font-semibold">
            Research Assistant
          </h2>

          <p className="text-sm text-slate-400">
            Explore, understand and query your documents.
          </p>
        </header>

        {error && (
          <div className="bg-red-950 text-red-300 p-3 m-4 rounded-lg">
            {error}
          </div>
        )}

        
        <ChatWindow
          messages={messages}
          thinking={thinking}
        />

        <ChatInput
          onSend={handleSend}
          disabled={!document || uploading || thinking}
        />

      </main>

    </div>
  );
}

export default App;