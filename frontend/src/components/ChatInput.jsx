import { useState } from "react";
import { Send } from "lucide-react";

function ChatInput({ onSend, disabled }) {
  const [question, setQuestion] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!question.trim() || disabled) return;

    onSend(question.trim());
    setQuestion("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-slate-800 p-4"
    >
      <div className="max-w-4xl mx-auto flex items-center gap-3 bg-slate-900 border border-slate-700 rounded-xl p-3">

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about your document..."
          disabled={disabled}
          className="flex-1 min-w-0 bg-transparent outline-none text-white placeholder-slate-500"
        />

        <button
          type="submit"
          disabled={disabled || !question.trim()}
          className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed p-3 rounded-lg transition"
        >
          <Send size={20} />
        </button>

      </div>

      <p className="text-xs text-slate-500 text-center mt-3">
        AI-generated answers may contain inaccuracies.
      </p>
    </form>
  );
}

export default ChatInput;