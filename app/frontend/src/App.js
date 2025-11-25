import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import Dashboard from './components/Dashboard';
import Rooms from './components/Rooms';
import Tenants from './components/Tenants';
import Payments from './components/Payments';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <h1>Room Rent Management</h1>
          <div className="nav-links">
            <Link to="/">Dashboard</Link>
            <Link to="/rooms">Rooms</Link>
            <Link to="/tenants">Tenants</Link>
            <Link to="/payments">Payments</Link>
          </div>
        </nav>
        <div className="content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/rooms" element={<Rooms />} />
            <Route path="/tenants" element={<Tenants />} />
            <Route path="/payments" element={<Payments />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;