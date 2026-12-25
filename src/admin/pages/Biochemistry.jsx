import { useState } from "react";
import { ArrowLeft, Printer, Microscope, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../component/AdminNavbar";

// [name, unit, reference range], copied from the printed form
const groups = [
  { heading: "", tests: [
    ["Fasting Blood Sugar (Plasma)", "mg%", "70 to 110 mg%"],
    ["Postprandial Blood Sugar (Plasma)", "mg%", "<140 mg%"],
    ["Postglucose Blood Sugar (Plasma)", "mg%", "<140 mg%"],
    ["Random Blood Sugar (Plasma)", "mg%", "<140 mg%"],
    ["Glycosylated Hb. (HbA1C)", "%", "4.8 - 6.0%"],
  ] },
  { heading: "Lipid Profile Test", tests: [
    ["Serum Cholesterol", "mg%", "Upto 200 mg%"],
    ["Serum Triglyceride", "mg%", "M 60 - 165 / F 40 - 140 mg%"],
    ["Serum HDL Cholesterol (Direct)", "mg%", "M 35 - 55 / F 45 - 65 mg%"],
    ["Serum LDL Cholesterol (Direct)", "mg%", "Upto 150 mg%"],
    ["V.L.D.L. Cholesterol", "mg%", "Upto 30 mg%"],
  ] },
  { heading: "Kidney Function Test", tests: [
    ["Serum Urea", "mg%", "10 - 45 mg%"],
    ["Serum Creatinine", "mg%", "0.5 - 1.4 mg%"],
    ["Serum Uric Acid", "mg%", "M 3.4-7.0 / F 2.4-6.7 mg%"],
  ] },
  { heading: "S. Electrolyte", tests: [
    ["Serum Sodium (Na) (ISE Method)", "Mol/L", "135 - 148 Mol/L"],
    ["Serum Potassium (K) (ISE Method)", "Mol/L", "3.5 - 5.5 Mol/L"],
    ["Serum Chloride (ISE Method)", "Mol/L", "Mol/L"],
  ] },
  { heading: "Liver Function Test", tests: [
    ["Serum Bilirubin Total", "mg%", "0.0 - 2.0 mg%"],
    ["Serum Bilirubin Direct", "mg%", "0.0 - 0.2 mg%"],
    ["Serum Bilirubin Indirect", "mg%", ""],
    ["Serum SGOT", "IU/L", "Upto 35 IU/L"],
    ["Serum SGPT", "IU/L", "M upto 45 / F upto 34 IU/L"],
    ["Serum Alkaline Phosphatase", "IU/L", "M 53-128, F 42-98, C 54-369 IU/L"],
    ["Serum Total Protein", "gm%", "6.3 - 8.4 gm%"],
    ["Serum Albumin", "gm%", "3.4 - 4.8 gm%"],
    ["Serum Globulin", "gm%", ""],
    ["Serum Amylase", "IU/L", "25 - 100 IU/L"],
    ["Serum Lipase", "IU/L", "Upto 60 IU/L"],
    ["Serum LDH", "mg%", ""],
    ["Serum Calcium", "mg%", "8.6 - 10.2 mg%"],
    ["Serum Phosphorus", "", "A 2.5-5.0 / C 4.0-7.0 mg%"],
  ] },
];

const css = `
.sheet { width: 194mm; margin: 0 auto; background: #fff; color: #17365D;
  font-family: Arial, Helvetica, sans-serif; border: 2px solid #17365D; border-radius: 8px; }
.sheet .head { display: flex; align-items: center; justify-content: space-between; padding: 3mm 5mm; }
.sheet h1 { font-size: 30px; font-weight: 900; margin: 0; text-align: center; line-height: 1.1; }
.sheet .address { font-size: 13px; font-weight: 700; text-align: center; }
.sheet .patient { padding: 0 4mm; font-size: 13px; font-weight: 700; }
.sheet .line { display: flex; gap: 8px; align-items: flex-end; height: 8mm; }
.sheet .line label { display: flex; gap: 4px; align-items: flex-end; white-space: nowrap; }
.sheet .grow { flex: 1; }
.sheet .patient input, .sheet .patient select { border: 0; border-bottom: 1px solid #17365D;
  border-radius: 0; background: transparent; font-size: 13px; font-weight: 700; color: #17365D;
  width: 100%; padding: 0 2px; text-transform: uppercase; }
.sheet h2 { font-size: 20px; font-weight: 900; text-align: center; margin: 2mm 0 1mm; }
.sheet table { width: 100%; border-collapse: collapse; table-layout: fixed; font-size: 12px; }
.sheet th { border-top: 2px solid #17365D; border-bottom: 2px solid #17365D; padding: 2px 6px; text-align: left; }
.sheet th + th, .sheet td + td { border-left: 1px solid #17365D; }
.sheet td { height: 5.4mm; padding: 0 6px; white-space: nowrap; }
.sheet .group { font-weight: 900; font-size: 13px; text-decoration: underline; }
.sheet td input { display: block; width: 100%; border: 0; background: transparent; padding: 0;
  font-size: 12px; font-weight: 700; color: #000; text-align: center; text-transform: uppercase; }
.sheet .foot { display: flex; justify-content: space-between; align-items: flex-end;
  border-top: 2px solid #17365D; padding: 2mm 4mm; font-size: 11px; font-weight: 700; }

@media screen {
  .sheet td input { background: #eef3fa; }
}
@page { size: A4 portrait; margin: 7mm; }
@media print {
  html, body { margin: 0 !important; padding: 0 !important; background: #fff !important;
    -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .no-print { display: none !important; }
  .page, .page main { min-height: 0 !important; padding: 0 !important; margin: 0 !important; }
  .sheet input::placeholder { color: transparent; }
  .sheet select { appearance: none; -webkit-appearance: none; }
  .sheet input[type="date"]::-webkit-calendar-picker-indicator { display: none; }
}
`;

const Biochemistry = () => {
  const navigate = useNavigate();
  const [patient, setPatient] = useState({
    name: "", age: "", sex: "", doc: "",
    date: new Date().toLocaleDateString("en-CA"),
  });
  const [results, setResults] = useState({});

  const field = (name, props = {}) => (
    <input
      {...props}
      value={patient[name]}
      onChange={(e) => setPatient({ ...patient, [name]: e.target.value })}
    />
  );

  let serial = 0;

  return (
    <div className="page min-h-screen bg-white">
      <style>{css}</style>
      <div className="no-print">
        <AdminNavbar />
      </div>

      <main className="p-5 overflow-x-auto">
        <div className="no-print flex justify-between mb-4">
          <button onClick={() => navigate("/admin/reports")}
            className="flex items-center gap-2 text-red-600 font-semibold">
            <ArrowLeft size={18} /> Back to Reports
          </button>
          <button onClick={() => window.print()}
            className="bg-red-600 text-white px-6 py-3 rounded-lg flex items-center gap-2">
            <Printer size={18} /> Print Report
          </button>
        </div>

        <div className="sheet">
          <div className="head">
            <Microscope size={55} />
            <div>
              <h1>DIVINE PATHO CLINIC</h1>
              <div className="address">LAXMI BAZAR, TTPS, TALCHER, Mob.- 7978115098</div>
            </div>
            <Plus size={55} strokeWidth={4} />
          </div>

          <div className="patient">
            <div className="line">
              <label className="grow">Patient’s Name {field("name")}</label>
              <label style={{ width: "28mm" }}>Age {field("age")}</label>
              <label style={{ width: "32mm" }}>
                Sex
                <select value={patient.sex}
                  onChange={(e) => setPatient({ ...patient, sex: e.target.value })}>
                  <option value=""></option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </label>
            </div>
            <div className="line">
              <label className="grow">Ref. by Dr. {field("doc")}</label>
              <label style={{ width: "48mm" }}>Date {field("date", { type: "date" })}</label>
            </div>
          </div>

          <h2>BIOCHEMISTRY REPORT</h2>

          <table>
            <colgroup>
              <col style={{ width: "7%" }} />
              <col style={{ width: "40%" }} />
              <col style={{ width: "22%" }} />
              <col style={{ width: "31%" }} />
            </colgroup>
            <thead>
              <tr>
                <th>Sl. No.</th>
                <th>Name of the Test</th>
                <th>Test Result (Unit)</th>
                <th>Ref. Range</th>
              </tr>
            </thead>
            <tbody>
              {groups.flatMap((group) => [
                group.heading && (
                  <tr key={group.heading}>
                    <td></td>
                    <td className="group">{group.heading}</td>
                    <td></td>
                    <td></td>
                  </tr>
                ),
                ...group.tests.map(([name, unit, range]) => (
                  <tr key={name}>
                    <td>{++serial}.</td>
                    <td>{name}</td>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <input aria-label={name} value={results[name] || ""}
                          onChange={(e) => setResults({ ...results, [name]: e.target.value })} />
                        <span style={{ width: "11mm", flexShrink: 0 }}>{unit}</span>
                      </div>
                    </td>
                    <td>{range}</td>
                  </tr>
                )),
              ])}
            </tbody>
          </table>

          <div className="foot">
            <div>
              N.B. :- 1. The Report is not valid for Medico legal case.<br />
              2. Sample Collection strictly as per the advice of laboratory doctor.<br />
              3. Laboratory has the right to recheck a sample showing abnormal value.
            </div>
            <div>Sign of Examiner</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Biochemistry;