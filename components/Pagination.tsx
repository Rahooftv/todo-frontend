import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
}

export default function Pagination({ page, setPage }: PaginationProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Previous Button */}
      <button
        onClick={() => setPage(page - 1)}
        disabled={page === 1}
        className="group flex items-center gap-1 px-3 py-2 text-sm font-semibold transition-all duration-200 
                   disabled:opacity-30 disabled:cursor-not-allowed
                   text-slate-600 hover:text-indigo-600"
      >
        <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
        <span>Previous</span>
      </button>

      {/* Page  */}
      <div className="flex items-center justify-center">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 font-bold border border-indigo-100 shadow-sm">
          {page}
        </span>
      </div>

      {/* Next Button */}
      <button
        onClick={() => setPage(page + 1)}
        className="group flex items-center gap-1 px-4 py-2 text-sm font-semibold transition-all duration-200 
                   text-slate-600 hover:text-indigo-600"
      >
        <span>Next</span>
        <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
      </button>
    </div>
  );
}