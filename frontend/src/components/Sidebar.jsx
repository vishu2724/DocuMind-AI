import {
  BrainCircuit,
  UploadCloud,
  FileText,
  LoaderCircle,
} from "lucide-react";

function Sidebar({ document, onUpload, uploading }) {
  return (
    <aside className="w-72 h-screen bg-slate-900 border-r border-slate-800 flex flex-col p-5">

      <div className="flex items-center gap-3 mb-10">
        <BrainCircuit className="text-indigo-400 shrink-0" size={32} />

        <div>
          <h1 className="text-xl font-bold text-white">
            DocuMind AI
          </h1>

          <p className="text-xs text-slate-400">
            Intelligent Research Assistant
          </p>
        </div>
      </div>

      <h2 className="text-sm font-semibold text-slate-400 mb-3">
        DOCUMENTS
      </h2>

      <label className={`border-2 border-dashed border-slate-700 rounded-xl p-6 flex flex-col items-center gap-3 transition ${
        uploading
          ? "opacity-50 cursor-not-allowed"
          : "cursor-pointer hover:border-indigo-400 hover:bg-slate-800"
      }`}>

        {uploading ? (
          <LoaderCircle
            size={32}
            className="text-indigo-400 animate-spin"
          />
        ) : (
          <UploadCloud
            size={32}
            className="text-indigo-400"
          />
        )}

        <span className="text-sm font-medium text-white">
          {uploading ? "Processing PDF..." : "Upload PDF"}
        </span>

        <span className="text-xs text-slate-400">
          {uploading ? "Generating embeddings" : "Click to select a document"}
        </span>

        <input
          type="file"
          accept=".pdf"
          disabled={uploading}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (file) onUpload(file);

            e.target.value = "";
          }}
        />

      </label>

      <div className="mt-8">

        <h2 className="text-sm font-semibold text-slate-400 mb-3">
          ACTIVE DOCUMENT
        </h2>

        {document ? (
          <div className="bg-slate-800 rounded-lg p-3">

            <div className="flex items-center gap-3">
              <FileText
                size={22}
                className="text-indigo-400 shrink-0"
              />

              <p className="text-sm text-white break-all">
                {document.filename}
              </p>
            </div>

            <div className="mt-3 text-xs text-slate-400 space-y-1">
              <p>Pages: {document.total_pages}</p>
              <p>Chunks: {document.total_chunks}</p>
              <p className="text-green-400">
                Ready to chat
              </p>
            </div>

          </div>
        ) : (
          <p className="text-sm text-slate-400">
            No document uploaded
          </p>
        )}

      </div>

      <div className="mt-auto border-t border-slate-800 pt-4">
        <p className="text-xs text-slate-500">
          Powered by RAG & Generative AI
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;