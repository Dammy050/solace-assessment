import  { SearchParams } from "@/lib/services/getAdvocates";
import { Suspense } from "react";
import Table from "@/components/Table";
import TableLoader from "@/components/TableLoader";

export default async function Home({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  return (
    <main className="flex pt-4 md:pt-8 md:p-4 flex-col space-y-6 items-center justify-center min-h-svh max-h-svh">
      <header className="h-15 md:h-20 shrink-0 flex items-center justify-center">
        <h1 className="text-4xl md:text-5xl leading-tight font-mollie-glaston font-bold text-primary-default text-center">
          Solace Advocates
        </h1>
      </header>
      <div className="flex-1 overflow-hidden flex flex-col w-full">
        <Suspense fallback={<TableLoader />}>
          <Table searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}
