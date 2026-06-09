import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Sun } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="navbar-container">
      <div className="nav-left">
        <div className="logo-icon"></div>
        <div className="logo-text-wrapper">
          <span className="logo-title">RADA</span>
          <span className="logo-subtitle">SAFE • ANONYMOUS</span>
        </div>
      </div>

      <div className="nav-center">
        <NavLink to="/" className="nav-link" end>Home</NavLink>
        <NavLink to="/report" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Make a Report</NavLink>
        <NavLink to="/track" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Track Report</NavLink>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
      </div>

      <div className="nav-right">
        <button className="icon-btn">
          <Sun size={20} />
        </button>
        <button className="btn-report" onClick={() => navigate('/report')}>
          Report Now
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
