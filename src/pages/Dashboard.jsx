import React from 'react';
import { Activity, CheckCircle2, Clock, AlertTriangle, Bell, Filter, FileText } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const data = [
  { name: 'J', reports: 10 },
  { name: 'F', reports: 15 },
  { name: 'M', reports: 18 },
  { name: 'A', reports: 22 },
  { name: 'M', reports: 24 },
  { name: 'J', reports: 28 },
  { name: 'J', reports: 32 },
  { name: 'A', reports: 35 },
  { name: 'S', reports: 30 },
  { name: 'O', reports: 40 },
  { name: 'N', reports: 42 },
  { name: 'D', reports: 47 },
];

const Dashboard = () => {
  return (
    <div className="dashboard-page">
      <span className="workspace-label">INVESTIGATOR WORKSPACE</span>
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">Case Dashboard</h1>
          <p className="dashboard-subtitle">Monitor, triage, and resolve reports across all institutions.</p>
        </div>
        <div className="header-actions">
          <button className="action-btn"><Bell size={18} /></button>
          <button className="action-btn"><Filter size={18} /></button>
          <input type="text" placeholder="Search by Report ID..." className="search-input" />
        </div>
      </div>

      <div className="kpi-grid">
        <div className="kpi-card">
          <div className="kpi-header">
            <Activity size={20} className="kpi-icon cyan" />
            <span className="kpi-change positive">+12%</span>
          </div>
          <div className="kpi-value">47</div>
          <div className="kpi-label">Active cases</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <CheckCircle2 size={20} className="kpi-icon cyan" />
            <span className="kpi-change positive">+24%</span>
          </div>
          <div className="kpi-value">89</div>
          <div className="kpi-label">Resolved this month</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <Clock size={20} className="kpi-icon cyan" />
            <span className="kpi-change negative">-18%</span>
          </div>
          <div className="kpi-value">4.2h</div>
          <div className="kpi-label">Avg response time</div>
        </div>

        <div className="kpi-card">
          <div className="kpi-header">
            <AlertTriangle size={20} className="kpi-icon red" />
            <span className="kpi-change positive">+2</span>
          </div>
          <div className="kpi-value">6</div>
          <div className="kpi-label">Urgent flags</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h2 className="chart-title">Reports over time</h2>
              <div className="chart-subtitle">Last 12 months</div>
            </div>
            <div className="chart-stat">↗ +28%</div>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-cyan)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent-cyan)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: 'var(--text-muted)', fontSize: 12}} 
                  dy={10}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px', color: '#fff' }}
                  itemStyle={{ color: 'var(--accent-cyan)' }}
                />
                <Area type="monotone" dataKey="reports" stroke="var(--accent-cyan)" strokeWidth={2} fillOpacity={1} fill="url(#colorReports)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <div>
              <h2 className="chart-title">By category</h2>
              <div className="chart-subtitle">Current quarter</div>
            </div>
          </div>
          <div className="category-bars">
            <div className="cat-bar-container">
              <div className="cat-bar-header">
                <span>Corruption</span>
                <span>38%</span>
              </div>
              <div className="cat-bar-track">
                <div className="cat-bar-fill" style={{ width: '38%', backgroundColor: '#00e5ff' }}></div>
              </div>
            </div>
            <div className="cat-bar-container">
              <div className="cat-bar-header">
                <span>Sexual Assault</span>
                <span>22%</span>
              </div>
              <div className="cat-bar-track">
                <div className="cat-bar-fill" style={{ width: '22%', backgroundColor: '#ff3366' }}></div>
              </div>
            </div>
            <div className="cat-bar-container">
              <div className="cat-bar-header">
                <span>Physical Violence</span>
                <span>18%</span>
              </div>
              <div className="cat-bar-track">
                <div className="cat-bar-fill" style={{ width: '18%', backgroundColor: '#ffb020' }}></div>
              </div>
            </div>
            <div className="cat-bar-container">
              <div className="cat-bar-header">
                <span>Emotional Abuse</span>
                <span>22%</span>
              </div>
              <div className="cat-bar-track">
                <div className="cat-bar-fill" style={{ width: '22%', backgroundColor: '#00e5ff' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="recent-cases">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={18} className="text-cyan" />
          <h2 className="chart-title" style={{ marginBottom: 0 }}>Recent cases</h2>
        </div>
        <a href="#" className="view-all">View all</a>
      </div>
    </div>
  );
};

export default Dashboard;
