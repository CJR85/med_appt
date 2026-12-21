import './ReportsLayout.css'

function ReportsLayout() {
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
              <tr>
                <td colSpan={5}>
                  <div className="reports-empty-state" role="status">
                    <div className="reports-empty-icon" aria-hidden="true">
                      <svg viewBox="0 0 48 48" fill="none">
                        <path
                          d="M14 6.75h14l9 9v22.5H14a3 3 0 0 1-3-3v-25.5a3 3 0 0 1 3-3Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M28 7v9h9M18 25h15M18 31h12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <h2>No reports yet</h2>
                    <p>
                      Reports and visit documents will appear here when they
                      are available.
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  )
}

export default ReportsLayout
