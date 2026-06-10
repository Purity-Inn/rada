import React, { useState } from 'react';
import { Lock, Scale, AlertTriangle, Shield, Heart } from 'lucide-react';
import './MakeReport.css';

const MakeReport = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [stepIndex, setStepIndex] = useState(0);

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
        {['Category', 'Details', 'Evidence'].map((label, i) => (
          <div
            key={label}
            role="button"
            tabIndex={0}
            onClick={() => setStepIndex(i)}
            onKeyDown={(e) => { if (e.key === 'Enter') setStepIndex(i); }}
            className={`step ${stepIndex === i ? 'active' : ''}`}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="category-card-container">
        {stepIndex === 0 && (
          <>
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
          </>
        )}

        {stepIndex === 1 && (
          <div>
            <h2 className="card-title">Details</h2>
            <p className="card-subtitle">Provide details about the incident (who, when, where).</p>
            <textarea className="details-input" rows={6} placeholder="Write details here..."></textarea>
          </div>
        )}

        {stepIndex === 2 && (
          <div>
            <h2 className="card-title">Evidence</h2>
            <p className="card-subtitle">Attach any supporting files or links (optional).</p>
            <div className="evidence-placeholder">No upload configured in demo</div>
          </div>
        )}

        <div className="step-actions" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.75rem' }}>
          <button className="btn-secondary" onClick={() => setStepIndex(Math.max(0, stepIndex - 1))} disabled={stepIndex === 0}>Back</button>
          {stepIndex < 2 ? (
            <button className="btn-primary" onClick={() => setStepIndex(Math.min(2, stepIndex + 1))} disabled={stepIndex === 0 && !selectedCategory}>Next</button>
          ) : (
            <button className="btn-primary">Submit Report</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MakeReport;
