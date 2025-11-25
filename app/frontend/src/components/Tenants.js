import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Tenants() {
  const [tenants, setTenants] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    roomId: '',
    moveInDate: '',
    securityDeposit: ''
  });

  useEffect(() => {
    fetchTenants();
    fetchRooms();
  }, []);

  const fetchTenants = async () => {
    try {
      const response = await axios.get('/api/tenants');
      setTenants(response.data);
    } catch (error) {
      console.error('Error fetching tenants:', error);
    }
  };

  const fetchRooms = async () => {
    try {
      const response = await axios.get('/api/rooms');
      setRooms(response.data.filter(r => r.status === 'available'));
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/tenants', formData);
      setShowForm(false);
      setFormData({ name: '', email: '', phone: '', roomId: '', moveInDate: '', securityDeposit: '' });
      fetchTenants();
      fetchRooms();
    } catch (error) {
      console.error('Error creating tenant:', error);
      alert('Error creating tenant');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tenant?')) {
      try {
        await axios.delete(`/api/tenants/${id}`);
        fetchTenants();
        fetchRooms();
      } catch (error) {
        console.error('Error deleting tenant:', error);
      }
    }
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Tenants</h2>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : 'Add Tenant'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" required value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Room</label>
              <select required value={formData.roomId} onChange={(e) => setFormData({...formData, roomId: e.target.value})}>
                <option value="">Select Room</option>
                {rooms.map(room => (
                  <option key={room._id} value={room._id}>{room.roomNumber} - ${room.rent}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Move In Date</label>
              <input type="date" required value={formData.moveInDate} onChange={(e) => setFormData({...formData, moveInDate: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Security Deposit</label>
              <input type="number" required value={formData.securityDeposit} onChange={(e) => setFormData({...formData, securityDeposit: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-success">Add Tenant</button>
          </form>
        )}

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Room</th>
              <th>Move In Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tenants.map(tenant => (
              <tr key={tenant._id}>
                <td>{tenant.name}</td>
                <td>{tenant.email}</td>
                <td>{tenant.phone}</td>
                <td>{tenant.roomId ? tenant.roomId.roomNumber : 'N/A'}</td>
                <td>{new Date(tenant.moveInDate).toLocaleDateString()}</td>
                <td><span className={`badge ${tenant.status === 'active' ? 'badge-success' : 'badge-danger'}`}>{tenant.status}</span></td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(tenant._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Tenants;