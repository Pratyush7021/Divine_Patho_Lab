
import { Users, CheckCircle, Clock, IndianRupee } from "lucide-react";

const AccountSummary = ({ records = [] }) => {
  const totalCredit = records.reduce(
    (total, item) => total + Number(item.credit || 0), 0
  );

  const totalPaid = records.reduce(
    (total, item) => total + Number(item.paid || 0), 0
  );

  const pending = Math.max(0, totalCredit - totalPaid);

  const cards = [
    {
      title: "Total Labs",
      value: records.length,
      icon: Users,
      color: "text-teal-600",
      bg: "bg-teal-50",
    },
    {
      title: "Completed Payments",
      value: records.filter(
        (item) => item.credit > 0 && item.paid >= item.credit
      ).length,
      icon: CheckCircle,
      color: "text-green-600",
      bg: "bg-green-50",
    },
    {
      title: "Pending Payments",
      value: records.filter(
        (item) => item.credit > item.paid
      ).length,
      icon: Clock,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: "Total Credit",
      value: `₹${totalCredit.toLocaleString("en-IN")}`,
      icon: IndianRupee,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="bg-white border rounded-xl p-5 shadow-sm flex items-center gap-4"
          >
            <div className={`${card.bg} ${card.color} p-4 rounded-xl`}>
              <Icon size={27} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900">
                {card.value}
              </h3>
              <p className="text-sm text-gray-500">
                {card.title}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AccountSummary;
