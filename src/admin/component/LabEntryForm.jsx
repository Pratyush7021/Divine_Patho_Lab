
import { useEffect, useState } from "react";
import { ArrowLeft, Save, MessageCircle } from "lucide-react";
import { calculateAmount, getRecords, saveRecord } from "../utils/accounting";

const LabEntryForm = ({ lab, category, onBack }) => {
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const [notes, setNotes] = useState("");
  const [credit, setCredit] = useState("");
  const [paid, setPaid] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const existing = getRecords().find(
      (item) =>
        item.category === category &&
        item.labId === lab.id &&
        item.date === date
    );

    setNotes(existing?.notes || "");
    setCredit(existing?.creditExpression || "");
    setPaid(existing?.paidExpression || "");
    setMessage("");
  }, [date, category, lab.id]);

  const creditTotal = calculateAmount(credit);
  const paidTotal = calculateAmount(paid);

  const valid =
    creditTotal !== null &&
    paidTotal !== null &&
    creditTotal >= 0 &&
    paidTotal >= 0;

  const balance = valid
    ? Math.max(0, creditTotal - paidTotal)
    : 0;

  const completed =
    valid && creditTotal > 0 && paidTotal >= creditTotal;

  const createRecord = () => ({
    category,
    labId: lab.id,
    labName: lab.name,
    phone: lab.phone || "",
    date,
    notes,
    creditExpression: credit,
    paidExpression: paid,
    credit: creditTotal,
    paid: paidTotal,
    updatedAt: new Date().toISOString(),
  });

  const handleSave = () => {
    if (!valid) {
      setMessage("Please enter valid amounts using numbers and + only.");
      return false;
    }

    saveRecord(createRecord());
    setMessage("Record saved successfully!");
    return true;
  };

  const handleSaveAndSend = () => {
    if (!valid) {
      setMessage("Please enter valid amounts using numbers and + only.");
      return;
    }

    saveRecord(createRecord());

    const dateText = new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      { day: "2-digit", month: "long", year: "numeric" }
    );

    const pdfWindow = window.open("", "_blank");

    if (!pdfWindow) {
      setMessage("Please allow pop-ups to generate the statement.");
      return;
    }

    const escapeHtml = (value) =>
      String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[character]);

    pdfWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>${escapeHtml(lab.name)} Statement</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 35px; color: #222; }
          h1 { color: #b91c1c; }
          table { width: 100%; border-collapse: collapse; margin-top: 25px; }
          td, th { border: 1px solid #ddd; padding: 13px; text-align: left; }
          th { background: #f5f5f5; }
          .balance { margin-top: 25px; font-size: 20px; font-weight: bold; }
          .footer { margin-top: 60px; color: #666; font-size: 12px; }
          @media print { button { display: none; } }
        </style>
      </head>
      <body>
        <h1>DIVINE PATHO LAB</h1>
        <h2>Daily Accounting Statement</h2>
        <p><strong>Lab:</strong> ${escapeHtml(lab.name)}</p>
        <p><strong>Date:</strong> ${escapeHtml(dateText)}</p>
        <p><strong>Category:</strong> ${escapeHtml(category)}</p>
        <table>
          <tr><th>Description</th><th>Amount</th></tr>
          <tr><td>Credit</td><td>₹${creditTotal.toFixed(2)}</td></tr>
          <tr><td>Paid</td><td>₹${paidTotal.toFixed(2)}</td></tr>
        </table>
        <p><strong>Notes:</strong> ${escapeHtml(notes || "—")}</p>
        <p class="balance">Remaining Balance: ₹${balance.toFixed(2)}</p>
        <p><strong>Status:</strong> ${completed ? "Paid" : "Pending"}</p>
        <div class="footer">Divine Patho Lab</div>
        <button onclick="window.print()">Print / Save as PDF</button>
      </body>
      </html>
    `);

    pdfWindow.document.close();

    const phone = (lab.phone || "").replace(/\D/g, "");

    const whatsappMessage = encodeURIComponent(
      `Hello ${lab.name}, your daily accounting statement for ${dateText} is ready. Credit: ₹${creditTotal}. Paid: ₹${paidTotal}. Remaining balance: ₹${balance}. Please find the statement attached.`
    );

    if (phone) {
      window.open(
        `https://wa.me/${phone}?text=${whatsappMessage}`,
        "_blank"
      );
    } else {
      window.open(
        `https://wa.me/?text=${whatsappMessage}`,
        "_blank"
      );
    }

    setMessage("Record saved. Save the statement as PDF and attach it in WhatsApp.");
  };

  return (
    <div className="bg-white border rounded-xl shadow-sm p-5 sm:p-7">

      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 hover:text-red-700 mb-6"
      >
        <ArrowLeft size={19} /> Back to labs
      </button>

      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          {lab.name}
        </h2>
        <p className="text-gray-500 mt-1">
          Daily Accounting Form
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        <div>
          <label className="block font-semibold text-gray-700 mb-2">
            Booking Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-200"
          />
        </div>

        <div>
          <label className="block font-semibold text-gray-700 mb-2">
            Pathology Lab Name
          </label>
          <input
            value={lab.name}
            readOnly
            className="w-full border rounded-lg p-3 bg-gray-50 text-gray-600"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block font-semibold text-gray-700 mb-2">
            Notes / Description
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Enter details about today's transactions..."
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-200"
          />
        </div>

        <div>
          <label className="block font-semibold text-red-700 mb-2">
            Credit Amount (₹)
          </label>
          <input
            value={credit}
            onChange={(e) => setCredit(e.target.value)}
            placeholder="Example: 500+1000+500"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-red-200"
          />
          <p className="text-sm text-gray-500 mt-2">
            Calculated Credit
          </p>
          <h3 className="text-2xl font-bold text-red-700">
            {creditTotal === null ? "Invalid amount" : `₹${creditTotal.toLocaleString("en-IN")}`}
          </h3>
        </div>

        <div>
          <label className="block font-semibold text-green-700 mb-2">
            Paid Amount (₹)
          </label>
          <input
            value={paid}
            onChange={(e) => setPaid(e.target.value)}
            placeholder="Example: 500+500"
            className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-200"
          />
          <p className="text-sm text-gray-500 mt-2">
            Calculated Paid
          </p>
          <h3 className="text-2xl font-bold text-green-700">
            {paidTotal === null ? "Invalid amount" : `₹${paidTotal.toLocaleString("en-IN")}`}
          </h3>
        </div>

      </div>

      <div className="bg-gray-50 border rounded-xl p-5 mt-7">
        <div className="flex justify-between mb-3">
          <span className="text-gray-600">Total Credit</span>
          <strong>₹{valid ? creditTotal.toLocaleString("en-IN") : "—"}</strong>
        </div>

        <div className="flex justify-between mb-3">
          <span className="text-gray-600">Total Paid</span>
          <strong className="text-green-700">
            ₹{valid ? paidTotal.toLocaleString("en-IN") : "—"}
          </strong>
        </div>

        <div className="border-t pt-4 flex justify-between items-center">
          <span className="font-bold">Remaining Balance</span>
          <strong className="text-2xl text-red-700">
            ₹{valid ? balance.toLocaleString("en-IN") : "—"}
          </strong>
        </div>

        <p className={`mt-3 font-semibold ${completed ? "text-green-700" : "text-orange-600"}`}>
          {completed ? "Payment Completed" : "Payment Pending"}
        </p>
      </div>

      {message && (
        <p className="mt-4 text-sm font-medium text-blue-700">
          {message}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <button
          onClick={handleSave}
          disabled={!valid}
          className="flex-1 flex items-center justify-center gap-2 bg-gray-800 hover:bg-black text-white p-3 rounded-lg disabled:opacity-50"
        >
          <Save size={19} /> Save
        </button>

        <button
          onClick={handleSaveAndSend}
          disabled={!valid}
          className="flex-1 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white p-3 rounded-lg disabled:opacity-50"
        >
          <MessageCircle size={19} /> Save & Send PDF
        </button>
      </div>

    </div>
  );
};

export default LabEntryForm;
