import { Link } from 'react-router-dom';

export default function Syllabus() {
  return (
    <div className="container py-5" style={{ maxWidth: 900 }}>
      <h2 style={{ color: 'var(--navy)' }}>Exam Pattern</h2>
      <p className="text-muted">Civil Services Examination: three stages.</p>

      <div className="card p-3 mb-3">
        <h5>1. Preliminary (screening)</h5>
        <ul className="mb-0">
          <li>Paper I: General Studies, 200 marks</li>
          <li>Paper II: CSAT, 200 marks, qualifying only (33% needed)</li>
          <li>Objective type, with negative marking</li>
          <li>Marks are used only to decide who goes to Mains</li>
        </ul>
      </div>

      <div className="card p-3 mb-3">
        <h5>2. Main (written)</h5>
        <div className="table-responsive">
          <table className="table mb-0">
            <thead><tr><th>Paper</th><th>Marks</th><th>Counts for rank?</th></tr></thead>
            <tbody>
              <tr><td>Paper A: Indian language</td><td>300</td><td>Qualifying</td></tr>
              <tr><td>Paper B: English</td><td>300</td><td>Qualifying</td></tr>
              <tr><td>Essay</td><td>250</td><td>Yes</td></tr>
              <tr><td>General Studies I to IV</td><td>4 x 250</td><td>Yes</td></tr>
              <tr><td>Optional subject (2 papers)</td><td>2 x 250</td><td>Yes</td></tr>
            </tbody>
          </table>
        </div>
        <p className="small text-muted mt-2 mb-0">Written merit total: 1750 marks.</p>
      </div>

      <div className="card p-3 mb-4">
        <h5>3. Interview (personality test)</h5>
        <p className="mb-0">275 marks. Final ranking is Mains (1750) plus Interview (275) = 2025 marks.</p>
      </div>

      <p className="small text-muted">
        Subjects, marks and rules can change. Read the current notification and the full syllabus on
        upsc.gov.in. Use the <Link to="/study">Study Materials</Link> section to organise your own notes
        by subject.
      </p>
    </div>
  );
}