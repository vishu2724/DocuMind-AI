import { BrainCircuit, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import SourceCard from "./SourceCard";

function Message({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>

      {!isUser && (
        <div className="bg-indigo-600 rounded-lg p-2 h-fit">
          <BrainCircuit size={22} />
        </div>
      )}

      <div
        className={`max-w-[85%] rounded-xl p-4 ${
          isUser
            ? "bg-indigo-600"
            : "bg-slate-900 border border-slate-800"
        }`}
      >

        {isUser ? (
          <p className="whitespace-pre-wrap break-words">
            {message.content}
          </p>
        ) : (
          <>
            <div className="text-sm leading-relaxed break-words [&_p]:mb-3 [&_ul]:list-disc [&_ol]:list-decimal [&_li]:ml-5 [&_strong]:font-bold [&_h2]:font-bold [&_h3]:font-semibold">
              <ReactMarkdown>
                {message.content}
              </ReactMarkdown>
            </div>

            {message.sources?.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-700">

                <h3 className="text-xs font-semibold text-slate-400 mb-3">
                  REFERENCED SOURCES
                </h3>

                <div className="flex flex-col gap-2">
                  {message.sources.map((source) => (
                    <SourceCard
                      key={source.source_id}
                      source={source}
                    />
                  ))}
                </div>

              </div>
            )}
          </>
        )}

      </div>

      {isUser && (
        <div className="bg-slate-800 rounded-lg p-2 h-fit">
          <User size={22} />
        </div>
      )}

    </div>
  );
}

export default Message;