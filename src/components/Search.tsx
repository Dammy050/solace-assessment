"use client";

import { useState, useEffect, Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import buildQueryString from "@/lib/helpers/buildQueryString";
import { Pagination } from "@/lib/services/getAdvocates";

const renderResultText = (
  pagination: Pagination | undefined,
  searchTerm: string
) => {
  if (!pagination) return null;
  const { count, offset, limit, totalPages, total } = pagination;

  if (count > 0) {
    const start = offset + 1;
    const end = Math.min(offset + limit, total);

    return (
      <span className="text-gray-500 whitespace-nowrap text-sm">
        Showing {start}-{end} of {total.toLocaleString()}
        {searchTerm && (
          <>
            {" "}
            result{count > 1 ? "s" : ""} for: &quot;
            <b className="text-black">{searchTerm}</b>&quot;
          </>
        )}{" "}
        ({totalPages.toLocaleString()} Page{totalPages > 1 ? "s" : ""})
      </span>
    );
  }
  return searchTerm ? (
    <span className="text-gray-500 text-sm">
      Searching {searchTerm && ` for: "${searchTerm}"`}
    </span>
  ) : null;
};

function SearchComponent({
  pagination,
}: {
  pagination?: Pagination | undefined;
}) {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get("q") || "";
  const [inputValue, setInputValue] = useState<string>(searchTerm);
  const pathname = usePathname();
  const { replace } = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      const url = buildQueryString(pathname, {
        q: inputValue,
        ...(inputValue !== searchTerm && { page: "1" }),
      });
      replace(url);
    }, 500);

    return () => clearTimeout(timeout);
  }, [inputValue, pathname, replace, searchTerm]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleResetSearch = () => {
    setInputValue("");
    replace(pathname, { scroll: true });
  };

  return (
    <div className="flex pt-4 px-6 gap-x-6 gap-y-4 pb-4 flex-col-reverse md:flex-row md:pb-6 md:pt-6 flex-wrap items-center justify-between w-full md:mb-6 gap-4 bg-gradient-to-r from-gray-50 to-emerald-50 md:rounded-xl border border-gray-200 md:mx-0">
      <div className="truncate">
        <div className="text-sm text-gray-600 font-medium">
          {renderResultText(pagination, searchTerm)}
        </div>
      </div>
      <div className="relative md:ml-auto md:max-w-md w-full">
        <input
          value={inputValue}
          onChange={handleSearch}
          type="search"
          placeholder="Search advocates by name, specialty, or location..."
          className="w-full ring-1 ring-gray-300 rounded-lg pl-4 pr-10 py-3 focus:outline-none focus:ring-2 focus:ring-[#3F937C] transition-all duration-200 placeholder:text-sm placeholder:text-gray-500 shadow-sm"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700">
          {inputValue ? (
            <button
              type="button"
              onClick={handleResetSearch}
              className="cursor-pointer text-base text-gray-200 rounded-lg p-2 bg-[#285e50] hover:bg-primary-default transition-all duration-200 shadow-sm"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z"
                clipRule="evenodd"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Search({
  pagination,
}: {
  pagination?: Pagination | undefined;
}) {
  return (
    <Suspense>
      <SearchComponent pagination={pagination} />
    </Suspense>
  );
}
