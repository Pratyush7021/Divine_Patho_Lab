
import { Search, ChevronRight } from "lucide-react";
import { useState } from "react";

const LabTable = ({ labs = [], records = [], onSelect }) => {
  const [search, setSearch] = useState("");

  const filteredLabs = labs.filter((lab) =>
    lab.name.toLowerCase().includes(search.toLowerCase())
  );

  const getRecord = (labId) =>
    records.find((item) => item.labId === labId);

  return (
    <div className="bg-white border rounded-xl shadow-sm overflow-hidden">

      <div className="p-5 border-b flex flex-col sm:flex-row gap-4 justify-between">
        <h2 className="text-lg font-bold text-gray-800">
          Pathology Labs
        </h2>

        <div className="relative w-full sm:w-80">
          <Search
            size={19}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search pathology lab..."
            className="w-full border rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-red-200"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[750px]">
          <thead className="bg-gray-50 text-gray-500 text-sm">
            <tr>
              <th className="p-4">SR NO</th>
              <th className="p-4">LAB NAME</th>
              <th className="p-4">CREDIT</th>
              <th className="p-4">PAID</th>
              <th className="p-4">STATUS</th>
              <th className="p-4">ACTION</th>
            </tr>
          </thead>

          <tbody>
            {filteredLabs.map((lab, index) => {
              const record = getRecord(lab.id);
              const credit = Number(record?.credit || 0);
              const paid = Number(record?.paid || 0);
              const completed = credit > 0 && paid >= credit;

              return (
                <tr
                  key={lab.id}
                  className="border-t hover:bg-red-50/50"
                >
                  <td className="p-4">{index + 1}</td>

                  <td
                    className={`p-4 font-semibold ${
                      completed ? "line-through text-gray-400" : "text-gray-800"
                    }`}
                  >
                    {lab.name}
                  </td>

                  <td className="p-4 text-red-700 font-semibold">
                    ₹{credit.toLocaleString("en-IN")}
                  </td>

                  <td className="p-4 text-green-700 font-semibold">
                    ₹{paid.toLocaleString("en-IN")}
                  </td>

                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      completed
                        ? "bg-green-100 text-green-700"
                        : "bg-orange-100 text-orange-700"
                    }`}>
                      {completed ? "Paid" : "Pending"}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => onSelect(lab)}
                      className="flex items-center gap-1 bg-red-700 hover:bg-red-800 text-white px-4 py-2 rounded-lg text-sm"
                    >
                      Open <ChevronRight size={17} />
                    </button>
                  </td>
                </tr>
              );
            })}

            {filteredLabs.length === 0 && (
              <tr>
                <td colSpan="6" className="p-8 text-center text-gray-500">
                  No pathology labs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default LabTable;
