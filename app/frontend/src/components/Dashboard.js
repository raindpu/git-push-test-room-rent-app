import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [stats, setStats] = useState({
    totalRooms: 0,
    availableRooms: 0,
    occupiedRooms: 0,
    totalTenants: 0,
    pendingPayments: 0
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const roomsRes = await axios.get('/api/rooms');
      const tenantsRes = await axios.get('/api/tenants');
      const paymentsRes = await axios.get('/api/payments');

      const rooms = roomsRes.data;
      const tenants = tenantsRes.data;
      const payments = paymentsRes.data;

      setStats({
        totalRooms: rooms.length,
        availableRooms: rooms.filter(r => r.status === 'available').length,
        occupiedRooms: rooms.filter(r => r.status === 'occupied').length,
        totalTenants: tenants.filter(t => t.status === 'active').length,
        pendingPayments: payments.filter(p => p.status === 'pending').length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <div>
      <h1>Dashboard</h1>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Rooms</h3>
          <p>{stats.totalRooms}</p>
        </div>
        <div className="stat-card">
          <h3>Available Rooms</h3>
          <p>{stats.availableRooms}</p>
        </div>
        <div className="stat-card">
          <h3>Occupied Rooms</h3>
          <p>{stats.occupiedRooms}</p>
        </div>
        <div className="stat-card">
          <h3>Active Tenants</h3>
          <p>{stats.totalTenants}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Payments</h3>
          <p>{stats.pendingPayments}</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;