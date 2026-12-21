import './ReportsLayout.css'

const sampleReports = [
  {
    id: 'sample-patient-report',
    title: 'Sample patient report',
    type: 'Demonstration',
    date: 'Sample file',
    status: 'Demo document',
    file: '/patient_report.pdf',
  },
]

function ReportsLayout({ reports = sampleReports }) {
  return (
    <main className="reports-page">
      <section className="reports-panel" aria-labelledby="reports-title">
        <header className="reports-header">
          <div className="reports-header-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M7 3.75h7.25L19 8.5v11.75H7a2 2 0 0 1-2-2v-12.5a2 2 0 0 1 2-2Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
              <path
                d="M14 4v5h5M9 13h6M9 16.5h6"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div>
            <p className="reports-eyebrow">HEALTH RECORDS</p>
            <h1 id="reports-title">Your Reports</h1>
            <p className="reports-intro">
              View your medical reports and visit documents in one place.
            </p>
          </div>
        </header>

        <div className="reports-table-wrap">
          <table className="reports-table">
            <caption className="reports-table-caption">
              Your medical reports
            </caption>
            <thead>
              <tr>
                <th scope="col">Report</th>
                <th scope="col">Type</th>
                <th scope="col">Date</th>
                <th scope="col">Status</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.length === 0 ? (
                <tr>
                  <td className="reports-empty-cell" colSpan={5}>
                    <div className="reports-empty-state" role="status">
                      <h2>No reports yet</h2>
                      <p>
                        Reports and visit documents will appear here when they
                        are available.
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                reports.map((report) => (
                  <tr key={report.id}>
                    <th
                      className="reports-row-title"
                      scope="row"
                      data-label="Report"
                    >
                      <span>{report.title}</span>
                      <small>Sample document for preview</small>
                    </th>
                    <td data-label="Type">
                      <span>{report.type}</span>
                    </td>
                    <td data-label="Date">
                      <span>{report.date}</span>
                    </td>
                    <td data-label="Status">
                      <span className="reports-status">{report.status}</span>
                    </td>
                    <td data-label="Action">
                      <div className="reports-actions">
                        <a
                          className="reports-action reports-action-view"
                          href={report.file}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View PDF
                        </a>
                        <a
                          className="reports-action reports-action-download"
                          href={report.file}
                          download="patient_report.pdf"
                        >
                          Download
                        </a>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default ReportsLayout
