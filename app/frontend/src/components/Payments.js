import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    tenantId: '',
    roomId: '',
    amount: '',
    paymentDate: '',
    paymentMonth: '',
    paymentMethod: 'cash',
    status: 'paid'
  });

  useEffect(() => {
    fetchPayments();
    fetchTenants();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await axios.get('/api/payments');
      setPayments(response.data);
    } catch (error) {
      console.error('Error fetching payments:', error);
    }
  };

  const fetchTenants = async () => {
    try {
      const response = await axios.get('/api/tenants');
      setTenants(response.data.filter(t => t.status === 'active'));
    } catch (error) {
      console.error('Error fetching tenants:', error);
    }
  };

  const handleTenantChange = (e) => {
    const selectedTenant = tenants.find(t => t._id === e.target.value);
    if (selectedTenant) {
      setFormData({
        ...formData,
        tenantId: e.target.value,
        roomId: selectedTenant.roomId._id,
        amount: selectedTenant.roomId.rent
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/payments', formData);
      setShowForm(false);
      setFormData({ tenantId: '', roomId: '', amount: '', paymentDate: '', paymentMonth: '', paymentMethod: 'cash', status: 'paid' });
      fetchPayments();
    } catch (error) {
      console.error('Error creating payment:', error);
      alert('Error creating payment');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this payment?')) {
      try {
        await axios.delete(`/api/payments/${id}`);
        fetchPayments();
      } catch (error) {
        console.error('Error deleting payment:', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const badgeClass = status === 'paid' ? 'badge-success' : status === 'pending' ? 'badge-warning' : 'badge-danger';
    return <span className={`badge ${badgeClass}`}>{status}</span>;
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Payments</h2>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : 'Add Payment'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div className="form-group">
              <label>Tenant</label>
              <select required value={formData.tenantId} onChange={handleTenantChange}>
                <option value="">Select Tenant</option>
                {tenants.map(tenant => (
                  <option key={tenant._id} value={tenant._id}>
                    {tenant.name} - Room {tenant.roomId ? tenant.roomId.roomNumber : 'N/A'}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Amount</label>
              <input type="number" required value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Payment Date</label>
              <input type="date" required value={formData.paymentDate} onChange={(e) => setFormData({...formData, paymentDate: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Payment Month</label>
              <input type="month" required value={formData.paymentMonth} onChange={(e) => setFormData({...formData, paymentMonth: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select value={formData.paymentMethod} onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}>
                <option value="cash">Cash</option>
                <option value="card">Card</option>
                <option value="transfer">Transfer</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="overdue">Overdue</option>
              </select>
            </div>
            <button type="submit" className="btn btn-success">Add Payment</button>
          </form>
        )}

        <table>
          <thead>
            <tr>
              <th>Tenant</th>
              <th>Room</th>
              <th>Amount</th>
              <th>Month</th>
              <th>Payment Date</th>
              <th>Method</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(payment => (
              <tr key={payment._id}>
                <td>{payment.tenantId ? payment.tenantId.name : 'N/A'}</td>
                <td>{payment.roomId ? payment.roomId.roomNumber : 'N/A'}</td>
                <td>${payment.amount}</td>
                <td>{payment.paymentMonth}</td>
                <td>{new Date(payment.paymentDate).toLocaleDateString()}</td>
                <td>{payment.paymentMethod}</td>
                <td>{getStatusBadge(payment.status)}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(payment._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Payments;