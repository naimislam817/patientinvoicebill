// src/PatientReleaseBill.jsx
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

/* =========================
   USER VARIABLES
   ========================= */
const patient = {
  patientId: "PR250800242",
  regNo: "PA250800043",
  name: "BABY OF RINKU",
  address: "66 NO. SUKH LAL DAS LANE, SUTRAPUR, DHAKA",
  cell: "01827148376",
  bedNo: "NICU-03",
  gender: "Male",
  admDate: "03/08/2025 12:20:12 AM",
  dischargeOn: "10/08/2025 2:34:07 PM",
  age: "0Y 0M 1D",
  refBy: "Prof / Dr",
  postedBy: "sharif",
  printedBy: "sharif",
  hospital: {
    name: "Millennium Specialized Hospital Ltd.",
    addressLine: "Ashraf Tower, 4/1 Walter Road, Sutrapur, Dhaka-1100",
    unit: "Millennium Unit-01",
  },
};

const billItems = [
  { particular: "Admission Charge", charge: 1500, unit: 1, sc: 0, subtotal: 1500, less: 0, net: 1500 },
  { particular: "Bed Charge NICU-03", charge: 6000, unit: 8, sc: 0, subtotal: 48000, less: 0, net: 48000 },
  { particular: "Consultant Fee - DR.PALASH CHANDRA DAS (PA123)", charge: 500, unit: 15, sc: 0, subtotal: 7500, less: 0, net: 7500 },
  { particular: "Consultant Fee - Prof. Dr. Reaz Mobarak (0030)", charge: 800, unit: 6, sc: 0, subtotal: 4800, less: 0, net: 4800 },
  { particular: "Double Photo Therapy (Per Hour)", charge: 200, unit: 60, sc: 0, subtotal: 12000, less: 0, net: 12000 },
  { particular: "Emergency", charge: 300, unit: 1, sc: 0, subtotal: 300, less: 0, net: 300 },
  { particular: "iv Cannula", charge: 200, unit: 6, sc: 0, subtotal: 1200, less: 0, net: 1200 },
  { particular: "LabTest", charge: 8135, unit: 1, sc: 0, subtotal: 8135, less: 0, net: 8135 },
  { particular: "Medicine Bill", charge: 5311, unit: 1, sc: 0, subtotal: 5311, less: 1, net: 5310 },
  { particular: "Oxygen Charge", charge: 100, unit: 55, sc: 0, subtotal: 5500, less: 0, net: 5500 },
  { particular: "Pulse Oxymeter Charge", charge: 50, unit: 4, sc: 0, subtotal: 200, less: 0, net: 200 },
  { particular: "Radiology", charge: 1200, unit: 1, sc: 0, subtotal: 1200, less: 0, net: 1200 },
  { particular: "RBS (Strip) for Indoor", charge: 100, unit: 20, sc: 0, subtotal: 2000, less: 0, net: 2000 },
  { particular: "Service Charge", charge: 4800, unit: 1, sc: 0, subtotal: 4800, less: 0, net: 4800 },
  { particular: "Single Photo Therapy (Per Hour)", charge: 100, unit: 78, sc: 0, subtotal: 7800, less: 0, net: 7800 },
  { particular: "Special Test", charge: 400, unit: 1, sc: 0, subtotal: 400, less: 0, net: 400 },
  { particular: "Syringe Pump", charge: 50, unit: 4, sc: 0, subtotal: 200, less: 0, net: 200 },
];

const totals = {
  totalOfNICU: 110845,
  grandTotal: 110846,
  subtotal: 100845,
  advanceCollection: 10000,
  due: 90845,
};

const qrDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='90' height='90'><rect width='100%' height='100%' fill='#fff'/><rect x='10' y='10' width='20' height='20' fill='#000'/></svg>`
)}`;

/* =========================
   COMPONENT
   ========================= */
export default function PatientReleaseBill() {
  const borderColor = "#ccc";
  const small = { fontSize: "11px" };
  const dottedRow = { borderBottom: `1px dotted ${borderColor}` };

  return (
    <div className="container my-3" style={{ maxWidth: 980, fontFamily: "Arial, sans-serif", fontSize: 12 }}>
      <div className="p-3" style={{ border: `1px solid #ddd`, background: "#fff" }}>
        {/* Header */}
        <div className="text-center mb-2">
          <div style={{ fontWeight: "bold", fontSize: 14 }}>{patient.hospital.name}</div>
          <div style={{ fontSize: 11 }}>{patient.hospital.addressLine}</div>
          <div style={{ fontSize: 11 }}>{patient.hospital.unit}</div>
        </div>

        {/* Grey "Preview Bill" Row */}
        <div className="d-flex align-items-center justify-content-between" style={{ background: "#e6e6e6", padding: "4px 8px", border: `1px solid ${borderColor}` }}>
          <div style={{ fontSize: 10 }}>{patient.patientId} | {patient.regNo}</div>
          <div style={{ fontWeight: "bold", fontSize: 12 }}>Preview Bill</div>
          <div style={{ fontSize: 10 }}>{patient.regNo}{patient.patientId}</div>
        </div>

        {/* Patient Info */}
        <div className="border" style={{ borderColor, padding: 10, borderTop: "none" }}>
          <div className="row">
            <div className="col-md-9">
              <table style={{ width: "100%", ...small }}>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: "bold" }}>Patient Id :</td>
                    <td>{patient.patientId}</td>
                    <td style={{ fontWeight: "bold" }}>Reg No :</td>
                    <td>{patient.regNo}</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: "bold" }}>Name :</td>
                    <td>{patient.name}</td>
                    <td style={{ fontWeight: "bold" }}>Bed No :</td>
                    <td>{patient.bedNo}</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: "bold" }}>Address :</td>
                    <td colSpan={3}>{patient.address}</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: "bold" }}>Cell No :</td>
                    <td>{patient.cell}</td>
                    <td style={{ fontWeight: "bold" }}>Gender :</td>
                    <td>{patient.gender}</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: "bold" }}>Adm. Date :</td>
                    <td>{patient.admDate}</td>
                    <td style={{ fontWeight: "bold" }}>Discharge On :</td>
                    <td>{patient.dischargeOn}</td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: "bold" }}>Age :</td>
                    <td>{patient.age}</td>
                    <td style={{ fontWeight: "bold" }}>Ref by :</td>
                    <td>{patient.refBy}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="col-md-3 text-end">
              <img src={qrDataUri} alt="QR" style={{ width: 70, height: 70, border: `1px solid ${borderColor}` }} />
            </div>
          </div>
        </div>

        {/* Particulars Table */}
        <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 10 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${borderColor}` }}>
              <th align="left" style={{ ...small, fontWeight: "bold" }}>Particulars</th>
              <th align="right" style={{ ...small, fontWeight: "bold" }}>Charge</th>
              <th align="right" style={{ ...small, fontWeight: "bold" }}>Unit</th>
              <th align="right" style={{ ...small, fontWeight: "bold" }}>SC</th>
              <th align="right" style={{ ...small, fontWeight: "bold" }}>Subtotal</th>
              <th align="right" style={{ ...small, fontWeight: "bold" }}>Less</th>
              <th align="right" style={{ ...small, fontWeight: "bold" }}>Net Total</th>
            </tr>
          </thead>
          <tbody>
            {billItems.map((item, idx) => (
              <tr key={idx} style={dottedRow}>
                <td style={small}>{item.particular}</td>
                <td style={{ ...small }} align="right">{item.charge.toLocaleString()}</td>
                <td style={{ ...small }} align="right">{item.unit}</td>
                <td style={{ ...small }} align="right">{item.sc}</td>
                <td style={{ ...small }} align="right">{item.subtotal.toLocaleString()}</td>
                <td style={{ ...small }} align="right">{item.less}</td>
                <td style={{ ...small }} align="right">{item.net.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totals */}
        <div className="row mt-2">
          <div className="col-md-6">
            <table style={{ width: "100%", ...small }}>
              <tbody>
                <tr>
                  <td style={{ fontWeight: "bold" }}>Advance Collection :</td>
                  <td>{totals.advanceCollection.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: "bold" }}>Due :</td>
                  <td>{totals.due.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style={{ fontWeight: "bold" }}>In words :</td>
                  <td>RECEIVE WITH THANKS TAKA ONE HUNDRED THOUSAND EIGHT HUNDRED FORTY-FIVE ONLY</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="col-md-6">
            <table style={{ width: "100%", borderCollapse: "collapse", ...small }}>
              <tbody>
                <tr>
                  <td style={{ border: `1px solid ${borderColor}`, fontWeight: "bold" }}>Total of NICU :</td>
                  <td align="right" style={{ border: `1px solid ${borderColor}` }}>{totals.totalOfNICU.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style={{ border: `1px solid ${borderColor}`, fontWeight: "bold" }}>Grand Total :</td>
                  <td align="right" style={{ border: `1px solid ${borderColor}` }}>{totals.grandTotal.toLocaleString()}</td>
                </tr>
                <tr>
                  <td style={{ border: `1px solid ${borderColor}`, fontWeight: "bold" }}>SubTotal :</td>
                  <td align="right" style={{ border: `1px solid ${borderColor}` }}>{totals.subtotal.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="d-flex justify-content-between mt-3" style={small}>
          <div>
            <div style={{ background: "#e6e6e6", padding: "4px 8px", fontWeight: "bold", display: "inline-block" }}>
              Draft Bill {totals.subtotal.toLocaleString()}.00
            </div>
            <div className="mt-1">Posted By : {patient.postedBy}</div>
            <div>Served by : {patient.printedBy}</div>
          </div>
          <div className="text-end">
            <div>Powered by : Big Bang Ltd.</div>
            <div>Printed Date & Time : 8/10/2025, 3:49:16 PM</div>
            <div>Page 1 of 1</div>
          </div>
        </div>
      </div>
    </div>
  );
}
