import { useEffect, useRef } from "react";
import { BrainCircuit } from "lucide-react";
import Message from "./Message";

function ChatWindow({ messages, thinking }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, thinking]);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto p-6">

      {messages.length === 0 ? (

        <div className="h-full flex flex-col items-center justify-center gap-4">

          <BrainCircuit
            size={64}
            className="text-indigo-400"
          />

          <h2 className="text-3xl font-bold text-center">
            Welcome to DocuMind AI
          </h2>

          <p className="text-slate-400 text-center max-w-md">
            Upload a PDF and start asking questions.
            Get intelligent answers backed by source citations.
          </p>

        </div>

      ) : (

        <div className="max-w-4xl mx-auto flex flex-col gap-6">

          {messages.map((message) => (
            <Message
              key={message.id}
              message={message}
            />
          ))}

          {thinking && (
            <div className="flex items-start gap-3">

              <div className="bg-indigo-600 rounded-lg p-2">
                <BrainCircuit size={22} />
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">

                <p className="text-sm text-slate-400 mb-3">
                  Analyzing your document...
                </p>

                <div className="flex gap-2">
                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />

                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:150ms]" />

                  <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>

              </div>

            </div>
          )}

          <div ref={bottomRef} />

        </div>

      )}

    </div>
  );
}

export default ChatWindow;