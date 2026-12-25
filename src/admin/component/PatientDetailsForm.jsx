
const PatientDetailsForm = ({ patient, setPatient }) => {
  const fields = [
    { label: "Patient Name", name: "name", type: "text" },
    { label: "Age", name: "age", type: "text" },
    { label: "Sex", name: "sex", type: "select" },
    { label: "Referred By Doctor", name: "doctor", type: "text" },
    { label: "Report Date", name: "date", type: "date" },
  ];

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">
      <h2 className="text-lg font-bold text-gray-800 mb-5">
        Patient Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {field.label}
            </label>

            {field.type === "select" ? (
              <select
                name={field.name}
                value={patient[field.name] || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-red-500"
              >
                <option value="">Select Sex</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                value={patient[field.name] || ""}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg p-3 outline-none focus:border-red-500"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientDetailsForm;
