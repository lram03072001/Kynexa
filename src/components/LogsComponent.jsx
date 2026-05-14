import "./LogComponents.css";


export default function LogsComponent() {
  const logs = [
    {
      time: "03-24-2026; 10:02:25",
      resource: "LEM Lifting and Equipment Matrix -Sep 2025.pdf",
      type: "document_chunk",
      decision: "Allowed",
      reason: "No applicable RAG policies found",
    },
    {
      time: "03-24-2026; 11:15:47",
      resource: "Risk Assessment Report 2025.pdf",
      type: "data_snapshot",
      decision: "Denied",
      reason: "Policy violation detected",
    },
    {
      time: "03-24-2026; 12:30:12",
      resource: "Internal Audit Findings - Q3 2025.docx",
      type: "report_summary",
      decision: "Allowed",
      reason: "No applicable RAG policies found",
    },
    {
      time: "03-24-2026; 14:56:58",
      resource: "System Access Logs - March 2026.xlsx",
      type: "data_snapshot",
      decision: "Allowed",
      reason: "Potential data breach detected",
    },
    {
      time: "03-24-2026; 15:23:14",
      resource: "Incident Report Template 2025.docx",
      type: "document_chunk",
      decision: "Allowed",
      reason: "No applicable RAG policies found",
    },
    {
      time: "03-24-2026; 16:41:06",
      resource: "Vendor Security Assessment - Dec 2025.pdf",
      type: "report_summary",
      decision: "Allowed",
      reason: "No applicable RAG policies found",
    },
    {
      time: "03-24-2026; 17:55:50",
      resource: "Network Vulnerability Scan - Feb 2026.pdf",
      type: "document_chunk",
      decision: "Allowed",
      reason: "No applicable RAG policies found",
    },
    {
      time: "03-24-2026; 18:20:35",
      resource: "Data Encryption Policy - July 2025.docx",
      type: "data_snapshot",
      decision: "Denied",
      reason: "Unauthorized access attempt",
    },
  ];

  return (
    <div className="logs-wrapper">

      <div className="logs-table-card">

        <table className="logs-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Resource</th>
              <th>Resource Type</th>
              <th>Decision</th>
              <th>Reason</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log, index) => (
              <tr key={index}>

                <td>{log.time}</td>

                <td>{log.resource}</td>

                <td>{log.type}</td>

                <td>
                  <span
                    className={`logs-status ${
                      log.decision === "Allowed"
                        ? "allowed"
                        : "denied"
                    }`}
                  >
                    {log.decision}
                  </span>
                </td>

                <td>{log.reason}</td>

              </tr>
            ))}
          </tbody>
        </table>

        {/* Footer */}

        <div className="logs-footer">

          <p>1 - 10 of 100 items</p>

          <div className="logs-pagination">

            <span>10 results/page</span>

            <button>{"<"}</button>

            <span>1 / 10</span>

            <button>{">"}</button>

          </div>
        </div>
      </div>
    </div>
  );
}