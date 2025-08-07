import TableHead from "./TableHead";
import EmptyState from "./EmptyState";
import Search from "./Search";

export default function TableLoader() {
  return (
    <>
      <Search />
      <div className="flex flex-1 flex-col rounded-xl overflow-hidden md:border border-gray-200">
        <table className="w-full table-fixed border-collapse md:table hidden">
          <TableHead />
        </table>
        <EmptyState type="loading" />
      </div>
    </>
  );
}
