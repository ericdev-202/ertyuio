import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AddProcess({ onClose, existingProcess }) {
  const [jobDescription, setJobDescription] = useState("");
  const [search, setSearch] = useState(null);
  const [consent, setConsent] = useState(null);
  const [mutation_nw_no, setMutation_nw_no] = useState(null);
  const [compliance_cert, setCompliance_cert] = useState(null);
  const [valuation, setValuation] = useState(null);
  const [title_deed, setTitle_deed] = useState(null);
  const [msg, setMsg] = useState("");

  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    axios.get('http://10.10.3.6:8800/get')
      .then(res => setUserList(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    if (existingProcess) {
      setSelectedUser(existingProcess.user_id);
      setJobDescription(existingProcess.Job_Description || "");
    }
  }, [existingProcess]);

  const upload = () => {
    const formData = new FormData();

    // Append text field
    formData.append("Job_Description", jobDescription);
    formData.append("users", selectedUser);

    // Append files if they exist
    const fileFields = {
      search,
      consent,
      mutation_nw_no,
      compliance_cert,
      valuation,
      title_deed
    };

    let fileFieldSent = false;
    for (const [field, file] of Object.entries(fileFields)) {
      if (file) {
        formData.append(field, file);
        fileFieldSent = true;
      }
    }

    // Optional validation: require at least description or a file
    if (!jobDescription && !fileFieldSent) {
      setMsg("Please provide a Job Description or at least one file.");
      return;
    }

    const url = existingProcess
      ? `http://10.10.3.6:8800/update-process/${existingProcess.id}`
      : 'http://10.10.3.6:8800/creates';

    const method = existingProcess ? axios.patch : axios.post;

    method(url, formData)
      .then((response) => {
        console.log(response);
        if (response.data.Status === 'Success') {
          setMsg(existingProcess ? "Process Updated Successfully" : "Process Created Successfully");
          if (onClose) onClose();
        } else {
          setMsg("Failed: " + (response.data.Error || ""));
        }
      })
      .catch(er => {
        console.error("Upload error:", er);
        setMsg("Upload failed");
      });
  };

  return (
    <div className='d-fex justify-content-center align-items-center vh-100'>
      <div className='bg-white p-4 rounded'>
        <h2>{existingProcess ? "Update Process" : "Create Process"}</h2>

        <form>
          <div className="mb-2">
            <label className="form-label">Job Description</label>
            <input 
              className="form-control" 
              type="text" 
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)} 
            />
            {existingProcess?.Job_Description && (
              <small>Current: {existingProcess.Job_Description}</small>
            )}
          </div>

          <div className="mb-2">
            <label className="form-label">Search</label>
            <input className="form-control" type="file" onChange={(e) => setSearch(e.target.files[0])} />
            {existingProcess?.search && <small>Current: {existingProcess.search}</small>}
          </div>

          <div className="mb-2">
            <label className="form-label">Consent</label>
            <input className="form-control" type="file" onChange={(e) => setConsent(e.target.files[0])} />
            {existingProcess?.consent && <small>Current: {existingProcess.consent}</small>}
          </div>

          <div className="mb-2">
            <label className="form-label">Mutation NW No</label>
            <input className="form-control" type="file" onChange={(e) => setMutation_nw_no(e.target.files[0])} />
            {existingProcess?.mutation_nw_no && <small>Current: {existingProcess.mutation_nw_no}</small>}
          </div>

          <div className="mb-2">
            <label className="form-label">Compliance Certificate</label>
            <input className="form-control" type="file" onChange={(e) => setCompliance_cert(e.target.files[0])} />
            {existingProcess?.compliance_cert && <small>Current: {existingProcess.compliance_cert}</small>}
          </div>

          <div className="mb-2">
            <label className="form-label">Valuation</label>
            <input className="form-control" type="file" onChange={(e) => setValuation(e.target.files[0])} />
            {existingProcess?.valuation && <small>Current: {existingProcess.valuation}</small>}
          </div>

          <div className="mb-2">
            <label className="form-label">Title Deed</label>
            <input className="form-control" type="file" onChange={(e) => setTitle_deed(e.target.files[0])} />
            {existingProcess?.title_deed && <small>Current: {existingProcess.title_deed}</small>}
          </div>

          <div className="mb-2">
            <label className="form-label">Select Client</label>
            <select
              className="form-select"
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              required
            >
              <option value="">-- Select Client --</option>
              {userList.map(user => (
                <option key={user.id} value={user.id}>{user.national_id}</option>
              ))}
            </select>
          </div>

          <button type="button" className="btn btn-primary" onClick={upload}>
            {existingProcess ? "Update" : "Upload"}
          </button>
        </form>

        <p className="mt-3 text-center">{msg}</p>
      </div>
    </div>
  );
}

export default AddProcess;
