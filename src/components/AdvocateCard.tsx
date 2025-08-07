import { Advocate } from "@/db/schema";
import formatPhoneNumber from "@/lib/helpers/formatPhoneNumber";
import SpecialtyList from "./SpecialtyList";

interface AdvocateCardProps {
  advocate: Advocate;
}

export default async function MobileCard({ advocate }: AdvocateCardProps) {
  return (
    <div
      key={advocate.id}
      className="bg-white cursor-pointer shadow-lg rounded-xl border border-gray-200 
      overflow-hidden"
    >
      <div className="bg-gradient-to-r from-primary-default via-primary-default/80 to-primary-default p-6 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2 font-mollie-glaston">
              {advocate.firstName} {advocate.lastName}
            </h3>
            <div className="flex items-center space-x-2">
              <svg
                className="w-4 h-4 text-emerald-200"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="text-sm text-emerald-100 font-medium">
                {advocate.city}
              </p>
            </div>
          </div>
          <span className="inline-flex items-center px-3 py-2 rounded-lg text-xs font-medium bg-[#f4e5ca] text-[#bc7d06] shadow-sm border border-[#bc7d06]/20">
            {advocate.degree}
          </span>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-4 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200">
            <div className="text-3xl font-bold text-primary-default mb-1">
              {advocate.yearsOfExperience}
            </div>
            <div className="text-sm text-primary-default font-medium uppercase tracking-wide">
              {advocate.yearsOfExperience === 1 ? "Year" : "Years"} Experience
            </div>
          </div>
          <div className="text-center p-4 flex flex-col items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200">
            <div className="text-sm font-mono text-gray-800 mb-1 font-medium">
              {formatPhoneNumber(advocate.phoneNumber)}
            </div>
            <div className="text-sm text-gray-600 font-medium uppercase tracking-wide">
              Contact
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-bold text-gray-900 mb-4 flex items-center uppercase tracking-wide">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
            Specialties
          </h4>
          <SpecialtyList specialties={advocate.specialties} />
        </div>
      </div>
    </div>
  );
}
