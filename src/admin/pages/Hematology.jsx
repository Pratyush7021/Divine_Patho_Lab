import { ArrowLeft, Printer, Microscope } from "lucide-react";
import { useNavigate } from "react-router-dom";
import AdminNavbar from "../component/AdminNavbar";

/* One line per row.  #  = heading,  _ = blank to type in,
   {A/B} = choose one,  text after | = normal range */
const frontLeft = `#HAEMATOLOGY|NORMAL RANGE
ESR _ mm/1st hr.|M 0-15 / F 0-20
AEC _ /Cumm|40-440
#CBC
Hb.% _ gm% (Sahli's)|M 14.5-16.5 / F 12.0-14.5
TWBC _ /Cumm|4000-11000
TRBC _ Mil/Cumm|M 4.5-5.5 / F 4.1-4.8
TPC _ Lak/Cumm|1.5-4.5
PCV _ gm%|M 38-50 / F 34-42
MCV _ fl|78-94
MCH _ pg%|24-33
MCHC _ g/dl%|30-35
DIFFERENTIAL LEUCOCYTE COUNT
NEUTRO _ %|40-70%
EOSINO _ %|0-6%
LYMPHO _ %|20-40%
BASO _ %|0-1%
MONO _ %|2-8%
BT _ Min _ Sec|1-4 Min
CT _ Min _ Sec|4-8 Min
Sickling Test (24 hrs) _|{POSITIVE/NEGATIVE}
BLOOD GR. {O/A/B/AB}
Rh Typing (Anti-D)|{POSITIVE/NEGATIVE}
MALARIA PARASITE
(PS/ICT CARD/BINAX) _
MICRO FILARIA (PS/ICT CARD) _
Coombs Test - Direct _
Coombs Test - Indirect _
Dengue Test: NS1 _
IgM _
IgG _
PT Test: Test _ Sec
Control _ Sec
PTINR _
ISI Value _`;

const serology = `#SEROLOGY
VDRL (CARD TEST) _
HBsAg (CARD TEST) _
HIV (I & II) (TRI DOT) _
HCV (CARD TEST) _
ASO (Titre) _|0-200 IU/ml
R.A. Factor _|0-15 IU/ml
CRP (Titre) _|0-0.6 mg/dl
Mantoux Test {72hrs/48hrs}
Given on _ Reading on _
Induration _ mm _
TOXO (IgM/IgG)|{POSITIVE/NEGATIVE}
TROP-T|{POSITIVE/NEGATIVE}`;

const biochem = `#BIOCHEMISTRY REPORT|Ref. range
F.B.S. _ mg%|70-110 mg%
P.P.B.S./PGBS _ mg%|<140 mg%
R B S _ mg%|<140 mg%
Bl Urea _ mg%|10-45 mg%
S. Creatinine _ mg%|0.5-1.4 mg%
S. URIC ACID _ mg%|M 3.4-7 / F 2.4-5.7
S. Sodium _ mmol/L|135-148 mmol/L
S. Potassium _ mmol/L|3.5-5.5 mmol/L
S. Bilirubin Total _ mg%|0.0-2.0 mg%
S. Bilirubin Direct _ mg%|0.0-0.2 mg%
S. Bilirubin Indirect _ mg%
S. SGOT _ IU/L|Upto 35 IU/L
S. SGPT _ IU/L|M 45 / F 34 IU/L
S. Alk. Phos _ IU/L|M 53-128, F 42-98, C 54-369
S. T. Protein _ gm%|6.3-8.4 gm%
S. Albumin _ gm%|3.4-4.8 gm%
S. Globulin _ gm%
A/G Ratio _`;

const backLeft = `#URINE ANALYSIS
Colour - _
Transparency - _
Reaction - _
#CHEMICAL EXAM
Sugar (F) _ %
Sugar (PP/PG) _ %
Protein - _
Phosphate - _
Bile Salt - _
Bile Pigment - _
Benzidine Test - _
Ketone bodies - _
Chyle - _
Micral Test - _
24 hours Urine Protein - _
#MICROSCOPICAL EXAM. (Centrifuged)
R.B.C. _
Pus Cells _
EPTH. Cells _
Casts _
Crystals - _
Bacteria - _
Spermatozoa _
Yeast _
Mucus Threads _
#URINE PREGNANCY TEST
Strip {POSITIVE/NEGATIVE}
Card {POSITIVE/NEGATIVE}
#STOOL ANALYSIS
Colour - _
Consistency - _
Mucus - _
#CHEMICAL EXAM
Occult Blood (Card Test) - _
Reducing Sugar - _`;

const backRight = `#MICROSCOPICAL EXAM
Ova - _
Cyst - _
Larva - _
R.B.C. _
Pus cells - _
Veg cells - _
Bacteria Flora - _
Fat Globules - _
Starch - _
Yeast - _
Muscle Fibres - _
#SEMEN ANALYSIS
Collection Time _
Examination Time _
Quantity _
Viscosity _
#MICROSCOPIC
Pus cells _ /H.P.F.
R.B.C. _ /G.P.F.
Epithelial Cells _ /H.P.F.
Sperm Motility _
Sluggish _
Dead _
Total sperm Count _ Millions/ml`;

const others = `Others _
Sputum for AFB {Negative/Positive}
Skin for AFB {Negative/Positive}
TB card test _`;

const Lines = ({ text }) =>
  text.split("\n").map((line, i) => {
    const heading = line.startsWith("#");
    const [left, right] = line.replace("#", "").split("|");
    const parts = (s) =>
      s.split(/(_|\{[^}]+\})/).map((p, j) => {
        if (p === "_") return <input key={j} aria-label={left} />;
        if (p[0] !== "{") return p && <span key={j}>{p}</span>;
        const choices = p.slice(1, -1).split("/");
        return (
          <select key={j} aria-label={left} defaultValue="">
            <option value="">{choices.join(" / ")}</option>
            {choices.map((c) => <option key={c}>{c}</option>)}
          </select>
        );
      });
    return (
      <div key={i} className={heading ? "row heading" : "row"}>
        {heading ? <b>{left}</b> : parts(left)}
        {right && <em>{parts(right)}</em>}
      </div>
    );
  });

const css = `
.report { width: 196mm; margin: 0 auto 20px; background: #fff; color: #17365D;
  font-family: Arial, Helvetica, sans-serif; font-size: 11.5px; }
.report .box { border: 2px solid #17365D; }
.report .cols { display: grid; grid-template-columns: 1fr 1fr; }
.report .cols > div { padding: 1mm 2mm; min-width: 0; }
.report .cols > div + div { border-left: 2px solid #17365D; }
.report .row { display: flex; align-items: flex-end; gap: 4px; height: 5.3mm; white-space: nowrap; }
.report .heading b { background: #17365D; color: #fff; padding: 1px 5px; }
.report em { margin-left: auto; font-style: normal; }
.report input, .report select, .report textarea { border: 0; border-bottom: 1px dotted #17365D;
  border-radius: 0; background: transparent; color: #000; font: inherit; font-weight: 700; padding: 0; }
.report input { flex: 1; min-width: 0; width: 100%; }
.report textarea { width: 100%; height: 45mm; border: 0; resize: none; }
.report header { display: flex; align-items: center; gap: 4mm; padding: 2mm 4mm; }
.report header > div:last-child { flex: 1; text-align: center; font-weight: 700; }
.report h1 { font: italic 900 32px Georgia, serif; margin: 0; }
.report h2 { text-align: center; font-size: 18px; font-weight: 900; margin: 1mm 0; }
.report .logo { border: 2px solid #17365D; border-radius: 50%; padding: 3mm; }
.report table { width: 100%; border-collapse: collapse; margin: 1mm 0; }
.report th, .report td { border: 1px solid #17365D; height: 5mm; text-align: center; }
.report .sign { text-align: right; font-weight: 700; font-style: italic; padding-top: 7mm; }

.report.back { box-sizing: border-box; width: 194mm; height: 278mm;
  display: flex; flex-direction: column; }
.report.back .cols { flex: 1; }
.report.back .row { height: 6.5mm; }

@page { size: A4 portrait; margin: 6mm; }
@media print {
  html, body { margin: 0 !important; padding: 0 !important; background: #fff !important;
    -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .no-print { display: none !important; }
  .page, .page main { min-height: 0 !important; padding: 0 !important; margin: 0 !important; }
  .report { margin: 0 auto; }
  .report.first { break-after: page; }
  .report select { appearance: none; -webkit-appearance: none; }
  .report input[type="date"]::-webkit-calendar-picker-indicator { display: none; }
}
`;

const Haematology = () => {
  const navigate = useNavigate();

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

        <section className="report first">
          <div className="box">
            <header>
              <div className="logo"><Microscope size={45} /></div>
              <div>
                <h1>DIVINE PATHO CLINIC</h1>
                <div style={{ fontSize: 24 }}>ଡ଼ିଭାଇନ୍ ପାଥୋ କ୍ଲିନିକ୍</div>
                <div style={{ fontSize: 13 }}>LAXMI BAZAR, TTPS, TALCHER, Mob.- 7978115098</div>
              </div>
            </header>
            <div style={{ padding: "0 3mm 2mm", fontSize: 13, fontWeight: 700 }}>
              <div className="row" style={{ height: "7mm" }}>
                Patient’s Name <input aria-label="Patient name" />
                Age <input aria-label="Age" style={{ flex: "0 0 22mm" }} />
                Sex <input aria-label="Sex" style={{ flex: "0 0 22mm" }} />
              </div>
              <div className="row" style={{ height: "7mm" }}>
                Refd. By Dr. <input aria-label="Referred by" />
                Date <input type="date" aria-label="Date" style={{ flex: "0 0 36mm" }}
                  defaultValue={new Date().toLocaleDateString("en-CA")} />
              </div>
            </div>
          </div>

          <div className="box cols" style={{ marginTop: "2mm" }}>
            <div><Lines text={frontLeft} /></div>
            <div>
              <Lines text={serology} />
              <div className="row heading"><b>WIDAL TEST</b></div>
              <table>
                <thead>
                  <tr>{["", "1:40", "1:80", "1:160", "1:320"].map((h) => <th key={h}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {["O", "H", "AH", "BH"].map((r) => (
                    <tr key={r}>
                      <th>{r}</th>
                      {[1, 2, 3, 4].map((n) => <td key={n}><input aria-label={`${r} ${n}`} /></td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <Lines text={"IgM _\nIgG _"} />
              <Lines text={biochem} />
            </div>
          </div>
          <div style={{ textAlign: "right", fontWeight: 700 }}>P.T.O.</div>
        </section>

        <section className="report box back">
          <h2>PATHOLOGY REPORT</h2>
          <div className="cols" style={{ borderTop: "2px solid #17365D" }}>
            <div><Lines text={backLeft} /></div>
            <div>
              <Lines text={backRight} />
              <div className="row"><b>IMPRESSION</b></div>
              <textarea aria-label="Impression" />
              <Lines text={others} />
              <div className="sign">Sign. of Examiner</div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Haematology;