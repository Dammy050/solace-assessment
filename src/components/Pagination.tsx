"use client";

import buildQueryString from "@/lib/helpers/buildQueryString";
import { GetAdvocatesResponse } from "@/lib/services/getAdvocates";
import { usePathname, useRouter } from "next/navigation";

export default function Pagination({
  pagination,
}: {
  pagination: GetAdvocatesResponse["meta"]["pagination"];
}) {
  const { replace } = useRouter();
  const pathname = usePathname();

  const handlePageChange = (page: number | null) => {
    if (!page) return;
    const url = buildQueryString(pathname, {
      page: page.toString(),
    });
    replace(url);
  };

  if (!pagination.previousPage && !pagination.nextPage) return null;

  return (
    <div className="relative px-6 py-6 md:rounded-xl md:rounded-t-none border md:border-0 md:border-t border-gray-200 flex items-center justify-between bg-gradient-to-r from-gray-50 to-emerald-50 border-t ">
      <div className="text-sm text-gray-700 font-medium">
        Page {pagination.page} of {pagination.totalPages}
      </div>
      <div className="flex gap-3">
        <button
          aria-label={
            pagination.previousPage ? `Go to previous page` : "No previous page"
          }
          disabled={!pagination.previousPage}
          className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
            pagination.previousPage
              ? "bg-emerald-800 text-white hover:bg-primary-default shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
          onClick={() => handlePageChange(pagination.previousPage)}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          <span>Previous</span>
        </button>
        <button
          aria-label={
            pagination.nextPage
              ? `Go to next page ${pagination.nextPage}`
              : "No next page"
          }
          disabled={!pagination.nextPage}
          className={`flex items-center space-x-2 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
            pagination.nextPage
              ? "bg-emerald-800 text-white hover:bg-primary-default shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
          onClick={() => handlePageChange(pagination.nextPage)}
        >
          <span>Next</span>
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
