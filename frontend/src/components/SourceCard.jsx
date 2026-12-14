import { FileText } from "lucide-react";

function SourceCard({ source }) {
  return (
    <div className="flex items-center gap-3 bg-slate-950 border border-slate-700 rounded-lg p-3">

      <FileText
        size={20}
        className="text-indigo-400 shrink-0"
      />

      <div className="min-w-0">
        <p className="text-sm text-slate-200 break-all">
          [{source.source_id}] {source.filename}
        </p>

        <p className="text-xs text-slate-400 mt-1">
          Page {source.page}
        </p>
      </div>

    </div>
  );
}

export default SourceCard;