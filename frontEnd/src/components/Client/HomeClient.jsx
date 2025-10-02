import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Clientadmin from './Clientadmin';

function HomeClient() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [processes, setProcesses] = useState([]);
  const [expandedRow, setExpandedRow] = useState(null);

  useEffect(() => {
    const storedUserRaw = localStorage.getItem('user');
    if (!storedUserRaw) {
      navigate('/');
      return;
    }

    try {
      const storedUser = JSON.parse(storedUserRaw);
      setUser(storedUser);

      axios
        .get(`http://10.10.3.6:8800/client-related/${storedUser.id}`)
        .then((res) => setProcesses(res.data))
        .catch((err) => console.error('Error fetching processes:', err));
    } catch (error) {
      console.error('Error parsing stored user:', error);
      navigate('/');
    }
  }, [navigate]);

  if (!user) return <div className="loading">Loading...</div>;

  return (
    <Clientadmin>
      <main>
        <div className="head-title">
          <div className="left">
            <h1>Dashboard</h1>
            <ul className="breadcrumb">
              <li>
                <a href="#">Dashboard</a>
              </li>
              <li>
                <i className="bx bx-chevron-right"></i>
              </li>
              <li>
                <a className="active" href="#">
                  Home
                </a>
              </li>
            </ul>
          </div>
          <a href="#" className="btn-download">
            <i className="bx bxs-cloud-download"></i>
            <span className="text">Download PDF</span>
          </a>
        </div>

        <div className="table-data client-table">
          <div className="order">
            <div className="head">
              <h3>Recent Projects</h3>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Job Description</th>
                  {/* <th className="hide-mobile">Consent</th> */}
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody className="client-table-body">
                {processes.map((item, index) => {
                  const hasOnlyJobDescription =
                    item.Job_Description &&
                    !item.search &&
                    !item.consent &&
                    !item.mutation_nw_no &&
                    !item.compliance_cert &&
                    !item.valuation &&
                    !item.title_deed;

                  const isCompleted =
                    item.search &&
                    item.consent &&
                    item.mutation_nw_no &&
                    item.compliance_cert &&
                    item.valuation &&
                    item.title_deed;

                  const isExpanded = expandedRow === index;

                  let statusText = 'Ongoing';
                  let statusColor = 'orange';

                  if (hasOnlyJobDescription) {
                    statusText = 'OnProgress';
                    statusColor = '#ffc107'; // yellow
                  } else if (isCompleted) {
                    statusText = 'Completed';
                    statusColor = 'green';
                  }

                  return (
                    <React.Fragment key={index}>
                      <tr>
                        {/* ✅ Show Job Description */}
                        <td>{item.Job_Description || 'No Description'}</td>

                        {/* <td className="hide-mobile">
                          {item.consent ? (
                            <a
                              href={`http://localhost:8800/uploads/${item.consent}`}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {item.consent}
                            </a>
                          ) : (
                            'No File'
                          )}
                        </td> */}

                        <td>
                          <span
                            style={{
                              display: 'inline-block',
                              padding: '5px 10px',
                              borderRadius: '12px',
                              color: 'white',
                              backgroundColor: statusColor,
                              fontWeight: 'bold',
                              fontSize: '0.9rem',
                            }}
                          >
                            {statusText}
                          </span>
                        </td>

                        <td>
                          <button
                            onClick={() =>
                              setExpandedRow(isExpanded ? null : index)
                            }
                            style={{
                              padding: '6px 12px',
							  marginLeft: '5px',
                              border: 'none',
                              borderRadius: '6px',
                              backgroundColor: '#007bff',
                              color: 'white',
                              cursor: 'pointer',
                              fontWeight: 'bold',
                              fontSize: '0.85rem',
                            }}
                          >
                            {isExpanded ? 'Hide' : 'ReadMore'}
                          </button>
                        </td>
                      </tr>

                      {/* Expanded Row */}
                      {isExpanded && (
                        <tr className="extra-row">
                          <td colSpan="8">
                            <div
                              className="extra-files"
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '10px',
                              }}
                            >
                              <div>
                                <strong>Job Description:</strong>{' '}
                                {item.Job_Description || 'No Description'}
                              </div>
                              
                              <div>
                                <strong>Search:</strong>{' '}
                                {item.search ? (
                                  <a
                                    href={`http://10.10.3.6:8800/uploads/${item.search}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {item.search}
                                  </a>
                                ) : (
                                  'No File'
                                )}
                              </div>
							  <div>
                                <strong>Consent:</strong>{' '}
                                {item.consent ? (
                                  <a
                                    href={`http://10.10.3.6:8800/uploads/${item.consent}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    {item.consent}
                                  </a>
                                ) : (
                                  'No File'
                                )}
                              </div>
                              <div>
                                <strong>Mutation NW No:</strong>{' '}
                                {item.mutation_nw_no ?(
									<a href={`http://10.10.3.6:8800/uploads/${item.mutation_nw_no}`}
									target='_blank'
									rel='noopener noreferrer'
									>{item.mutation_nw_no}</a>
								):(
								  'No File'
								)}
                              </div>
                              <div>
                                <strong>Compliance Cert:</strong>{' '}
								{item.compliance_cert ?(
									<a href={'http://10.10.3.6:8800/uploads/${item.compliance_cert}'}
									target='_blank'
									rel='noopener noreferrer'
									>{item.compliance_cert}</a>
								):(
								  'No File'
								)}
                              </div>
                              <div>
                                <strong>Valuation:</strong>{' '}
								{item.valuation ?(
									<a href={'http://10.10.3.6:8800/uploads/${item.valuation}'}
									target='_blank'
									rel='noopener noreferrer'
									>{item.valuation}</a>
								):(
								  'No File'
								)}
                              </div>
                              <div>
                                <strong>Title Deed:</strong>{' '}
								{item.title_deed ?(
									<a href={'http://10.10.3.6:8800/uploads/${item.title_deed}'}
									target='_blank'
									rel='noopener noreferrer'
									>{item.title_deed}</a>
								):(
								  'No File'
								)}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </Clientadmin>
  );
}

export default HomeClient;
