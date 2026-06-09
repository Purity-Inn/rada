import React, { useState } from 'react';
import { Lock, Scale, AlertTriangle, Shield, Heart } from 'lucide-react';
import './MakeReport.css';

const MakeReport = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const categories = [
    {
      id: 'corruption',
      name: 'Corruption',
      icon: <Scale size={28} strokeWidth={1.5} />,
      className: 'corruption'
    },
    {
      id: 'sexual',
      name: 'Sexual Assault',
      icon: <AlertTriangle size={28} strokeWidth={1.5} />,
      className: 'sexual'
    },
    {
      id: 'physical',
      name: 'Physical Violence',
      icon: <Shield size={28} strokeWidth={1.5} />,
      className: 'physical'
    },
    {
      id: 'emotional',
      name: 'Emotional Abuse',
      icon: <Heart size={28} strokeWidth={1.5} />,
      className: 'emotional'
    }
  ];

  return (
    <div className="report-page">
      <div className="encrypted-badge">
        <Lock size={14} />
        <span>Encrypted on your device before sending</span>
      </div>

      <h1 className="report-title">Make an anonymous report</h1>
      <p className="report-subtitle">No name. No email. No tracking.</p>

      <div className="progress-steps">
        <div className="step active">Category</div>
        <div className="step">Details</div>
        <div className="step">Evidence</div>
      </div>

      <div className="category-card-container">
        <h2 className="card-title">What are you reporting?</h2>
        <p className="card-subtitle">Pick the category that fits best.</p>

        <div className="categories-grid">
          {categories.map((category) => (
            <div 
              key={category.id} 
              className={`category-card ${category.className} ${selectedCategory === category.id ? 'selected' : ''}`}
              onClick={() => setSelectedCategory(category.id)}
            >
              <div className="category-icon">
                {category.icon}
              </div>
              <div className="category-name">
                {category.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MakeReport;
