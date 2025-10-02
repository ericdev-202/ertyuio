import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AddProcess from './AddProcess';
import axios from 'axios';
import Dashadmin from '../Dashboard/Dashadmin';

function Home() {
  const navigate = useNavigate(); 
  const [showModal, setShowModal] = useState(false);
  const [editProcess, setEditProcess] = useState(null);
  const [processes, setProcesses] = useState([]);
  const [expandedUserId, setExpandedUserId] = useState(null);

  // 🔐 Redirect if not logged in
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      navigate('/home'); // redirect to login page
    }
  }, [navigate]);

  const openModal = (process = null) => {
    setEditProcess(process);
    setShowModal(true);
  };

  const closeModal = () => {
    setEditProcess(null);
    setShowModal(false);
  };

  // Fetch processes
  useEffect(() => {
    axios.get('http://10.10.3.6:8800/processes')
      .then(res => {
        console.log("Fetched processes:", res.data);
        setProcesses(res.data);
      })
      .catch(err => console.log(err));
  }, []);

  // Group processes by user_id
  const grouped = processes.reduce((acc, item) => {
    if (!acc[item.user_id]) acc[item.user_id] = [];
    acc[item.user_id].push(item);
    return acc;
  }, {});

  // Completed means ALL required files are present
  const isCompleted = (entry) =>
    entry.search && entry.consent && entry.mutation_nw_no &&
    entry.compliance_cert && entry.valuation && entry.title_deed;

  const clientCount = Object.keys(grouped).length;
  const completedCount = Object.values(grouped).filter(userProcesses =>
    userProcesses.every(isCompleted)
  ).length;
  const ongoingCount = clientCount - completedCount;

  return (
    <Dashadmin>
      <div className="home-scroll-container">
        <main>
          <div className="head-title">
            <div className="left">
              <h1>Dashboard</h1>
              <ul className="breadcrumb">
                <li><a href="#">Dashboard</a></li>
                <li><i className='bx bx-chevron-right'></i></li>
                <li><a className="active" href="#">Home</a></li>
              </ul>
            </div>
            <a href="#" className="btn-download" onClick={() => openModal(null)}>
              <i className='bx bxs-cloud-upload'></i>
              <span className="text">Add Project</span>
            </a>
          </div>

          {/* Summary Cards */}
          <ul className="box-info">
            <li>
              <i className='bx bxs-folder'></i>
              <span className="text">
                <h3>{clientCount}</h3>
                <p>Total Clients Projects</p>
              </span>
            </li>
            <li>
              <i className='bx bxs-note'></i>
              <span className="text">
                <h3>{ongoingCount}</h3>
                <p>Ongoing Projects</p>
              </span>
            </li>
            <li>
              <i className='bx bxs-select-multiple'></i>
              <span className="text">
                <h3>{completedCount}</h3>
                <p>Completed Projects</p>
              </span>
            </li>
          </ul>

          {/* Table */}
          <div className="table-data home-client-table">
            <div className="order">
              <div className="head">
                <h3>Recent Projects</h3>
                <i className='bx bx-search'></i>
                <i className='bx bx-filter'></i>
              </div>
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>ID Number</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.keys(grouped).map((userId, index) => {
                    const userProcesses = grouped[userId];
                    const userName = userProcesses[0]?.name || 'Unknown User';
                    const allCompleted = userProcesses.every(isCompleted);

                    return (
                      <React.Fragment key={userId}>
                        {/* Main row per client */}
                        <tr onClick={() => setExpandedUserId(expandedUserId === userId ? null : userId)}>
                          <td style={{ width: '40px' }}>{index + 1}</td>
                          <td>{userName}</td>
                          <td style={{ color: allCompleted ? 'green' : 'orange' }}>
                            {allCompleted ? 'Completed' : 'In Progress'}
                          </td>
                        </tr>

                        {/* Expanded sub-rows */}
                        {expandedUserId === userId && (
                          userProcesses.map((p) => {
                            const hasOnlyJobDescription =
                              p.Job_Description &&
                              !p.search &&
                              !p.consent &&
                              !p.mutation_nw_no &&
                              !p.compliance_cert &&
                              !p.valuation &&
                              !p.title_deed;

                            return (
                              <tr key={p.id} className="sub-row">
                                <td colSpan="3">
                                  <div
                                    className="file-row"
                                    style={{
                                      backgroundColor: '#eee',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      gap: '15px',
                                      padding: '20px',
                                      width: '100%',
                                      boxSizing: 'border-box',
                                    }}
                                  >
                                    {/* ✅ Always show Job Description */}
                                    <div
                                      style={{
                                        background: '#fff',
                                        padding: '10px 15px',
                                        borderRadius: '6px',
                                        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
                                      }}
                                    >
                                      <strong>Job Description:</strong> {p.Job_Description || 'N/A'}
                                    </div>

                                    {hasOnlyJobDescription ? (
                                      // ✅ Only Job Description → "On Progress"
                                      <div
                                        style={{
                                          background: '#fff3cd',
                                          padding: '10px 15px',
                                          borderRadius: '6px',
                                          border: '1px solid #ffeeba',
                                          color: '#856404',
                                        }}
                                      >
                                        <strong>Status:</strong> On Progress
                                      </div>
                                    ) : (
                                      // ✅ Show file list
                                      <div
                                        style={{
                                          display: 'flex',
                                          flexWrap: 'wrap',
                                          gap: '20px',
                                          alignItems: 'center',
                                        }}
                                      >
                                        {[
                                          { label: 'Search', file: p.search },
                                          { label: 'Consent', file: p.consent },
                                          { label: 'Mutation No', file: p.mutation_nw_no },
                                          { label: 'Compliance Certificate', file: p.compliance_cert },
                                          { label: 'Valuation', file: p.valuation },
                                          { label: 'Title Deed', file: p.title_deed },
                                        ].map(({ label, file }) => (
                                          <div
                                            key={label}
                                            className="file-box"
                                            style={{
                                              display: 'flex',
                                              alignItems: 'center',
                                              gap: '6px',
                                              padding: '6px 10px',
                                              borderRadius: '6px',
                                            }}
                                          >
                                            <strong>{label}:</strong>
                                            {file ? (
                                              <a
                                                href={`http://10.10.3.6:8800/uploads/${file}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                style={{ textDecoration: 'none' }}
                                              >
                                                📄 {file}
                                              </a>
                                            ) : (
                                              <span style={{ color: '#888' }}>Not Uploaded</span>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}

                                    <button
                                      onClick={() => openModal(p)}
                                      className="btn btn-sm btn-outline-success"
                                      style={{
                                        padding: '4px 12px',
                                        fontSize: '0.9rem',
                                        alignSelf: 'flex-start',
                                      }}
                                    >
                                      Update
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </React.Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Todo Sidebar */}
            <div className="todo">
              <div className="head">
                <h3>Todos</h3>
              </div>
              <ul className="todo-list">
                <li className="completed"><p>Todo List</p><i className='bx bx-dots-vertical-rounded'></i></li>
                <li className="completed"><p>Todo List</p><i className='bx bx-dots-vertical-rounded'></i></li>
                <li className="not-completed"><p>Todo List</p><i className='bx bx-dots-vertical-rounded'></i></li>
                <li className="completed"><p>Todo List</p><i className='bx bx-dots-vertical-rounded'></i></li>
                <li className="not-completed"><p>Todo List</p><i className='bx bx-dots-vertical-rounded'></i></li>
              </ul>
            </div>
          </div>
        </main>

        {/* Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-content">
              <button className="close-button" onClick={closeModal}>×</button>
              <AddProcess onClose={closeModal} existingProcess={editProcess} />
            </div>
          </div>
        )}
      </div>
    </Dashadmin>
  );
}

export default Home;
