import { tableHeaders } from "@/lib/constants/tableHeaders";

export default async function TableHead() {
  return (
    <>
      <colgroup className="hidden md:table-column-group">
        {tableHeaders.map((header) => (
          <col
            key={header}
            className={header === "Specialties" ? "w-2/4" : "w-1/3"}
          />
        ))}
      </colgroup>
      <thead className="bg-gradient-to-r z-10 bg-primary-default sticky top-0 shadow-lg border-b">
        <tr>
          {tableHeaders.map((header) => (
            <th
              title={header}
              key={header}
              className="px-6 table-cell py-5 text-left text-sm font-bold text-white tracking-wider uppercase"
            >
              <div className="flex items-center  space-x-2">
                <span className="truncate">{header}</span>
                <div className="w-1 h-1 bg-white/30 rounded-full" />
              </div>
            </th>
          ))}
        </tr>
      </thead>
    </>
  );
}
