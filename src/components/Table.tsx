import EmptyState from "./EmptyState";
import getAdvocates, { SearchParams } from "@/lib/services/getAdvocates";
import TableHead from "./TableHead";
import Pagination from "./Pagination";
import Search from "./Search";
import formatPhoneNumber from "@/lib/helpers/formatPhoneNumber";
import AdvocateCard from "./AdvocateCard";
import SpecialtyList from "./SpecialtyList";

export default async function Table({
  searchParams,
}: {
  searchParams?: SearchParams;
}) {
  const { data, error } = await getAdvocates(searchParams);
  const advocates = data?.data;
  const pagination = data?.meta.pagination;

  return (
    <>
      <Search pagination={data?.meta.pagination} />
      {/* Desktop Table */}
      <div className="flex flex-1 md:rounded-xl flex-col overflow-hidden md:border border-gray-200 bg-white">
        <div className="overflow-x-auto overflow-y-auto">
          <table className="hidden table-fixed border-collapse md:table w-full min-w-full">
            <TableHead />
            <tbody className="divide-y divide-gray-100">
              {advocates &&
                advocates.length > 0 &&
                advocates.map((advocate) => (
                  <tr
                    key={advocate.id}
                    className="hover:bg-gray-50 cursor-pointer transition-colors duration-200 group"
                  >
                    <td className="px-6 py-5 text-sm font-semibold text-gray-900">
                      {advocate.firstName}
                    </td>
                    <td className="px-6 py-5 text-sm font-semibold text-gray-900">
                      {advocate.lastName}
                    </td>
                    <td className="px-6 py-5 text-sm text-gray-600">
                      {advocate.city}
                    </td>
                    <td className="px-6 py-6">
                      <span className="inline-flex items-center px-3 py-2 rounded-lg text-xs font-medium bg-[#f4e5ca] text-[#bc7d06] shadow-sm border border-[#bc7d06]/20">
                        {advocate.degree}
                      </span>
                    </td>
                    <td className="px-6 py-6">
                      <SpecialtyList
                        specialties={advocate.specialties}
                        truncate
                      />
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col">
                        <div className="flex items-center">
                          <span className="text-xl font-bold text-gray-900">
                            {advocate.yearsOfExperience}
                          </span>
                          <span className="ml-2 text-sm text-gray-600 font-medium">
                            {advocate.yearsOfExperience === 1
                              ? "year"
                              : "years"}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 uppercase tracking-wide mt-1">
                          Experience
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-6 font-mono text-sm">
                      {formatPhoneNumber(advocate.phoneNumber)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          {/* Mobile Cards */}

          {advocates && (
            <div className="md:hidden space-y-4 pb-4 px-4 md:px-0 mt-4">
              {advocates.length > 0 &&
                advocates.map((advocate) => (
                  <AdvocateCard key={advocate.id} advocate={advocate} />
                ))}
            </div>
          )}
        </div>
        {advocates && advocates.length === 0 && <EmptyState type="empty" />}
        {error && <EmptyState type="error" error={error} />}
        {pagination && <Pagination pagination={pagination} />}
      </div>
    </>
  );
}
