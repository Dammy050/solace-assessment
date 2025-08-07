"use client";

import { tableHeaders } from "@/lib/constants/tableHeaders";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

interface EmptyStateProps {
  type: "error" | "empty" | "loading";
  error?: React.ReactNode;
}

function EmptyStateComponent({ type, error }: EmptyStateProps) {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get("q");

  return (
    <div className="flex flex-col flex-1 justify-center items-center">
      <>
        {type === "loading" && (
          <div className="animate-spin rounded-full h-20 w-20 border-t-2 border-b-2 border-primary-default" />
        )}
        {type === "error" && (
          <div className="flex flex-col items-center gap-4">
            <p className="text-red-500 text-sm whitespace-pre text-center">
              {error}
            </p>
            <button
              type="button"
              className="bg-emerald-700 text-white px-4 py-2 rounded-md"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        )}
        {type === "empty" && (
          <p className="text-gray-500 text-center text-sm whitespace-pre">
            No advocates found{" "}
            {searchTerm && (
              <>
                for: <b>&quot;{searchTerm}&quot;</b>
              </>
            )}
          </p>
        )}
      </>
    </div>
  );
}

export default function EmptyState({ type, error }: EmptyStateProps) {
  return (
    <Suspense>
      <EmptyStateComponent type={type} error={error} />
    </Suspense>
  );
}
