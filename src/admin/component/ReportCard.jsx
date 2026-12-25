
import { ArrowRight } from "lucide-react";

const ReportCard = ({ title, description, icon: Icon, onClick }) => {
  return (
    <button
      onClick={onClick}
      className="group w-full bg-white rounded-xl p-6 border border-gray-200 shadow-sm hover:shadow-lg hover:border-red-400 transition text-left"
    >
      <div className="flex justify-between items-center">
        <div className="bg-red-50 text-red-600 p-4 rounded-xl">
          {Icon && <Icon size={30} />}
        </div>

        <ArrowRight
          size={20}
          className="text-gray-400 group-hover:text-red-600 group-hover:translate-x-1 transition"
        />
      </div>

      <h2 className="text-xl font-bold text-gray-800 mt-5">
        {title}
      </h2>

      <p className="text-sm text-gray-500 mt-2">
        {description}
      </p>

      <p className="text-red-600 font-semibold mt-5">
        Open Report
      </p>
    </button>
  );
};

export default ReportCard;
