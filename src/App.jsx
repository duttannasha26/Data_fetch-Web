import { useState, useEffect } from 'react';
import { collection, onSnapshot } from 'firebase/firestore';
import { firestore } from './firebase';
import './index.css';

function syntaxHighlight(json) {
  if (typeof json !== 'string') {
    json = JSON.stringify(json, undefined, 2);
  }
  if (!json) return '';
  
  json = json.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return json.replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
    let cls = 'json-number';
    if (/^"/.test(match)) {
      if (/:$/.test(match)) {
        cls = 'json-key';
      } else {
        cls = 'json-string';
      }
    } else if (/true|false/.test(match)) {
      cls = 'json-boolean';
    } else if (/null/.test(match)) {
      cls = 'json-null';
    }
    return '<span class="' + cls + '">' + match + '</span>';
  });
}

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [minMarks, setMinMarks] = useState(0);
  const [nameFilter, setNameFilter] = useState('');

  useEffect(() => {
    // Reference the 'students' collection in Firestore
    const studentsRef = collection(firestore, 'students');
    
    try {
      const unsubscribe = onSnapshot(studentsRef, (snapshot) => {
        if (!snapshot.empty) {
          const studentsData = {};
          snapshot.forEach((doc) => {
            studentsData[doc.id] = doc.data();
          });
          setData(studentsData);
        } else {
          setData({}); // Empty object means no data
        }
        setLoading(false);
        setError(null);
      }, (error) => {
        console.error("Firestore error:", error);
        setError(error.message);
        setLoading(false);
      });

      // Cleanup listener on unmount
      return () => unsubscribe();
    } catch (err) {
      console.error("Failed to connect to Firestore:", err);
      setError(err.message);
      setLoading(false);
    }
  }, []);

  return (
    <div className="app-container">
      <header className="header">
        <h1>Firebase Data Explorer</h1>
        <p>Real-time view of your 'students' Firestore collection</p>
      </header>

      <main className="glass-panel">
        <div className="data-section">
          <div className="data-header">
            <h2>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
                <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
              </svg>
              Student Rankings
            </h2>
            
            {loading ? (
              <span className="status-badge loading">
                <span className="status-dot"></span>
                Connecting...
              </span>
            ) : error ? (
              <span className="status-badge error">
                <span className="status-dot"></span>
                Error
              </span>
            ) : (
              <span className="status-badge">
                <span className="status-dot"></span>
                Live Connected
              </span>
            )}
          </div>

          <div className="filter-section" style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--card-border)' }}>
            <div className="filter-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Filter by Alphabet</label>
              <input 
                type="text" 
                placeholder="Type first letter..." 
                maxLength="1"
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
                style={{ background: 'rgba(15,23,42,0.6)', border: '1px solid var(--card-border)', color: 'white', padding: '0.6rem', borderRadius: '8px', outline: 'none' }}
              />
            </div>
            <div className="filter-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
              <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Min Total Marks: {minMarks}</label>
              <input 
                type="range" 
                min="0" 
                max="300" 
                value={minMarks}
                onChange={(e) => setMinMarks(Number(e.target.value))}
                style={{ width: '100%', cursor: 'pointer' }}
              />
            </div>
            <button 
              onClick={() => { setMinMarks(0); setNameFilter(''); }}
              style={{ alignSelf: 'flex-end', padding: '0.6rem 1rem', background: 'rgba(255,255,255,0.1)', border: '1px solid var(--card-border)', color: 'white', borderRadius: '8px', cursor: 'pointer', transition: '0.2s' }}
              onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.2)'}
              onMouseOut={(e) => e.target.style.background = 'rgba(255,255,255,0.1)'}
            >
              Reset Filters
            </button>
          </div>

          <div className="data-content">
            {error ? (
              <div className="empty-state">
                <div className="empty-state-icon">⚠️</div>
                <p>Failed to connect: {error}</p>
                <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', opacity: 0.7 }}>
                  Make sure your Firestore rules allow read access to the 'students' collection.
                </p>
              </div>
            ) : loading ? (
              <div className="json-viewer">
                <pre>Loading data from Firestore...</pre>
              </div>
            ) : data && Object.keys(data).length > 0 ? (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>student_ID</th>
                      <th>student_name</th>
                      <th>chemistry</th>
                      <th>physics</th>
                      <th>math marks</th>
                      <th style={{ color: 'var(--accent)', background: 'rgba(56, 189, 248, 0.05)' }}>Total Marks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Object.entries(data)
                      .map(([id, fields]) => {
                        const getVal = (possibleKeys) => {
                          const key = possibleKeys.find(pk => fields[pk] !== undefined || fields[pk.toUpperCase()] !== undefined || fields[pk.toLowerCase()] !== undefined);
                          if (!key) return 0; // Default to 0 for calculation
                          const actualKey = fields[key] !== undefined ? key : (fields[key.toUpperCase()] !== undefined ? key.toUpperCase() : key.toLowerCase());
                          return fields[actualKey];
                        };

                        const chem = Number(getVal(['CHEMISTRY', 'chemistry'])) || 0;
                        const phys = Number(getVal(['PHYSICS', 'physics'])) || 0;
                        const math = Number(getVal(['MATHS', 'maths', 'math marks'])) || 0;
                        const total = chem + phys + math;
                        const name = getVal(['NAME', 'name', 'student_name']) || '';
                        
                        return { 
                          id, 
                          fields, 
                          total,
                          studentID: getVal(['STUDENTID', 'studentid', 'student_ID']) || id,
                          name,
                          chem,
                          phys,
                          math
                        };
                      })
                      .filter(student => {
                        const nameMatch = !nameFilter || (student.name && student.name.toLowerCase().startsWith(nameFilter.toLowerCase()));
                        const marksMatch = student.total >= minMarks;
                        return nameMatch && marksMatch;
                      })
                      .sort((a, b) => b.total - a.total) // Sort by total marks descending
                      .map((student, index) => {
                        const renderCell = (val, isScore = true) => {
                          if (val === null || val === undefined || (isScore && isNaN(val))) return <span style={{ opacity: 0.3 }}>-</span>;
                          if (typeof val === 'number') return <span className="score-badge">{val}</span>;
                          return val;
                        };

                        return (
                          <tr key={student.id}>
                            <td className="id-cell">{student.studentID}</td>
                            <td className="name-cell">{student.name}</td>
                            <td>{renderCell(student.chem)}</td>
                            <td>{renderCell(student.phys)}</td>
                            <td>{renderCell(student.math)}</td>
                            <td style={{ background: 'rgba(56, 189, 248, 0.02)' }}>
                              <span className="score-badge" style={{ background: 'var(--accent-gradient)', color: 'white', border: 'none', minWidth: '50px' }}>
                                {student.total}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <div className="empty-state-icon">📭</div>
                <p>Your 'students' collection is currently empty.</p>
                <p style={{ fontSize: '0.875rem', marginTop: '0.5rem', opacity: 0.7 }}>
                  Add some data in the Firebase Console to see it appear here in real-time.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
