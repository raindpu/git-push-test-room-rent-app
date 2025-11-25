import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    roomNumber: '',
    floor: '',
    rent: '',
    status: 'available',
    amenities: ''
  });

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    try {
      const response = await axios.get('/api/rooms');
      setRooms(response.data);
    } catch (error) {
      console.error('Error fetching rooms:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const amenitiesArray = formData.amenities.split(',').map(a => a.trim()).filter(a => a);
      await axios.post('/api/rooms', {
        ...formData,
        amenities: amenitiesArray
      });
      setShowForm(false);
      setFormData({ roomNumber: '', floor: '', rent: '', status: 'available', amenities: '' });
      fetchRooms();
    } catch (error) {
      console.error('Error creating room:', error);
      alert('Error creating room');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this room?')) {
      try {
        await axios.delete(`/api/rooms/${id}`);
        fetchRooms();
      } catch (error) {
        console.error('Error deleting room:', error);
      }
    }
  };

  const getStatusBadge = (status) => {
    const badgeClass = status === 'available' ? 'badge-success' : status === 'occupied' ? 'badge-danger' : 'badge-warning';
    return <span className={`badge ${badgeClass}`}>{status}</span>;
  };

  return (
    <div>
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2>Rooms</h2>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : 'Add Room'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div className="form-group">
              <label>Room Number</label>
              <input type="text" required value={formData.roomNumber} onChange={(e) => setFormData({...formData, roomNumber: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Floor</label>
              <input type="number" required value={formData.floor} onChange={(e) => setFormData({...formData, floor: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Rent</label>
              <input type="number" required value={formData.rent} onChange={(e) => setFormData({...formData, rent: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})}>
                <option value="available">Available</option>
                <option value="occupied">Occupied</option>
                <option value="maintenance">Maintenance</option>
              </select>
            </div>
            <div className="form-group">
              <label>Amenities (comma separated)</label>
              <input type="text" value={formData.amenities} onChange={(e) => setFormData({...formData, amenities: e.target.value})} placeholder="WiFi, AC, Parking" />
            </div>
            <button type="submit" className="btn btn-success">Add Room</button>
          </form>
        )}

        <table>
          <thead>
            <tr>
              <th>Room Number</th>
              <th>Floor</th>
              <th>Rent</th>
              <th>Status</th>
              <th>Amenities</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map(room => (
              <tr key={room._id}>
                <td>{room.roomNumber}</td>
                <td>{room.floor}</td>
                <td>${room.rent}</td>
                <td>{getStatusBadge(room.status)}</td>
                <td>{room.amenities.join(', ')}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(room._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Rooms;