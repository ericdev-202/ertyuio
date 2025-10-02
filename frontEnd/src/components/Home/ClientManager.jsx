import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Dashadmin from '../Dashboard/Dashadmin';
// import '../../css/style.css';

function ClientManager() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    national_id: ''
  });

  const [clients, setClients] = useState([]);

  // Fetch recent clients on component load
  useEffect(() => {
    fetchClients();
  }, []);

  const fetchClients = () => {
    axios.get('http://10.10.3.6:8800/clients')
      .then(res => setClients(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post('http://10.10.3.6:8800/signup', formData)
      .then(res => {
        console.log(res.data);
        setFormData({ name: '', email: '', password: '', national_id: '' });
        fetchClients(); // Refresh client list
      })
      .catch(err => console.error(err));
  };

  return (
    <Dashadmin>
      <div className="table-data add-client-form">
        {/* Client Table */}
        <div className="order">
          <div className="head">
            <h3>Recent Clients</h3>
          </div>
          <table>
            <thead>
              <tr>
                {/* <th>ID</th>    */}
                <th>Name</th>
                <th>Phone No:</th>
                <th>National ID</th>
              </tr>
            </thead>
            <tbody>
              {clients.map(client => (
                <tr key={client.id}>
                  {/* <td>{client.id}</td> */}
                  <td>{client.name}</td>
                  <td>{client.password}</td>
                  <td>{client.national_id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Client Form */}
        <div className="too  add-client">
          <div className="head">
            <h3>Add New Client</h3>
          </div>

          <form onSubmit={handleSubmit} className="client-form">
            <div className="form-group">
              <label>Name:</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email:(use as username)</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Phone No:(use as password)</label>
              <input type="text" name="password" value={formData.password} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>National ID:</label>
              <input type="text" name="national_id" value={formData.national_id} onChange={handleChange} required />
            </div>
            <button type="submit" className="submit-btn">Add Client</button>
          </form>
        </div>
      </div>
    </Dashadmin>
  );
}

export default ClientManager;
