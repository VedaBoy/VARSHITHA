import React from 'react';
import { motion } from 'framer-motion';

const CandidateCard = ({ candidate }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#4ECDC4';
      case 'in-progress': return '#FFE66D';
      case 'pending': return '#FF6B6B';
      default: return '#999';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✅';
      case 'in-progress': return '🔄';
      case 'pending': return '⏳';
      default: return '❓';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (milliseconds) => {
    if (!milliseconds) return 'N/A';
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#4ECDC4';
    if (score >= 60) return '#FFE66D';
    return '#FF6B6B';
  };

  return (
    <motion.div
      className="candidate-card"
      whileHover={{ 
        scale: 1.02,
        y: -2
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      {/* Header with status and score */}
      <div className="candidate-header">
        <div className="candidate-info">
          <h3 className="candidate-name">
            {candidate.name || 'Anonymous Candidate'}
          </h3>
          <div className="candidate-status">
            <span 
              className="status-indicator"
              style={{ backgroundColor: getStatusColor(candidate.status) }}
            >
              {getStatusIcon(candidate.status)}
            </span>
            <span className="status-text">
              {candidate.status.replace('-', ' ').toUpperCase()}
            </span>
          </div>
        </div>
        
        {candidate.score !== undefined && (
          <div 
            className="candidate-score"
            style={{ backgroundColor: getScoreColor(candidate.score) }}
          >
            {candidate.score}
          </div>
        )}
      </div>

      {/* Contact Information */}
      <div className="contact-info">
        {candidate.email && (
          <div className="contact-item">
            <span className="contact-icon">📧</span>
            <span className="contact-text">{candidate.email}</span>
          </div>
        )}
        {candidate.phone && (
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <span className="contact-text">{candidate.phone}</span>
          </div>
        )}
      </div>

      {/* Interview Details */}
      <div className="interview-details">
        <div className="details-grid">
          <div className="detail-row">
            <span className="detail-label">Started:</span>
            <span className="detail-value">{formatDate(candidate.startTime || candidate.createdAt)}</span>
          </div>
          
          {candidate.timeSpent && (
            <div className="detail-row">
              <span className="detail-label">Duration:</span>
              <span className="detail-value">{formatDuration(candidate.timeSpent)}</span>
            </div>
          )}
          
          <div className="detail-row">
            <span className="detail-label">Questions:</span>
            <span className="detail-value">
              {candidate.currentQuestionIndex || 0} / 10
            </span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      {candidate.status === 'in-progress' && (
        <div className="progress-section">
          <div className="progress-label">Interview Progress</div>
          <div className="progress-container">
            <div 
              className="progress-bar"
              style={{ 
                width: `${((candidate.currentQuestionIndex || 0) / 10) * 100}%`,
                backgroundColor: getStatusColor(candidate.status)
              }}
            />
          </div>
        </div>
      )}

      {/* Summary Preview */}
      {candidate.summary && (
        <div className="summary-preview">
          <div className="summary-label">AI Summary:</div>
          <div className="summary-text">
            {candidate.summary.length > 100 
              ? `${candidate.summary.substring(0, 100)}...`
              : candidate.summary
            }
          </div>
        </div>
      )}

      {/* Action Button */}
      <div className="action-container">
        <div className="doodle-button">
          {candidate.status === 'completed' ? 'View Results' : 
           candidate.status === 'in-progress' ? 'Continue Interview' : 
           'Start Interview'}
          <span className="button-arrow">→</span>
        </div>
      </div>

      <style jsx>{`
        .candidate-card {
          background: var(--white);
          border: 4px solid var(--black);
          border-radius: var(--border-radius);
          padding: 20px;
          box-shadow: var(--shadow);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          position: relative;
          overflow: hidden;
        }

        .candidate-card::before {
          content: '';
          position: absolute;
          top: -8px;
          left: -8px;
          right: -8px;
          bottom: -8px;
          background: linear-gradient(45deg, var(--soft-yellow), var(--soft-pink));
          border-radius: calc(var(--border-radius) + 4px);
          z-index: -1;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 15px;
        }

        .candidate-info {
          flex: 1;
        }

        .candidate-name {
          font-family: 'Comic Neue', cursive;
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--primary-blue);
          margin-bottom: 8px;
          transform: rotate(-1deg);
        }

        .candidate-status {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .status-indicator {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid var(--black);
          font-size: 0.8rem;
        }

        .status-text {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--black);
        }

        .score-badge {
          background: var(--primary-blue);
          color: var(--white);
          border: 3px solid var(--black);
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.9rem;
          transform: rotate(5deg);
        }

        .contact-info {
          margin-bottom: 15px;
        }

        .contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 5px;
        }

        .contact-icon {
          font-size: 1rem;
        }

        .contact-text {
          font-size: 0.9rem;
          color: var(--black);
          font-weight: 500;
        }

        .interview-details {
          background: var(--soft-green);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 12px;
          margin-bottom: 15px;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;
        }

        .detail-row:last-child {
          margin-bottom: 0;
        }

        .detail-label {
          font-weight: 600;
          color: var(--black);
          font-size: 0.9rem;
        }

        .detail-value {
          font-weight: 500;
          color: var(--primary-blue);
          font-size: 0.9rem;
        }

        .progress-section {
          margin-bottom: 15px;
        }

        .progress-label {
          font-weight: 600;
          color: var(--black);
          margin-bottom: 8px;
          font-size: 0.9rem;
        }

        .progress-bar-container {
          background: var(--white);
          border: 2px solid var(--black);
          border-radius: var(--border-radius);
          height: 12px;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          transition: width 0.5s ease;
          border-radius: calc(var(--border-radius) - 2px);
        }

        .summary-preview {
          background: var(--light-blue);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 12px;
          margin-bottom: 15px;
        }

        .summary-label {
          font-weight: 600;
          color: var(--black);
          margin-bottom: 5px;
          font-size: 0.9rem;
        }

        .summary-text {
          font-size: 0.85rem;
          color: var(--black);
          line-height: 1.4;
          font-style: italic;
        }

        .card-action {
          text-align: center;
        }

        .action-button {
          background: var(--primary-blue);
          color: var(--white);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 10px 20px;
          font-weight: 600;
          font-size: 0.95rem;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
        }

        .action-arrow {
          font-size: 1.1rem;
          transition: transform 0.3s ease;
        }

        .candidate-card:hover .action-arrow {
          transform: translateX(3px);
        }

        @media (max-width: 768px) {
          .card-header {
            flex-direction: column;
            gap: 10px;
            align-items: flex-start;
          }

          .candidate-name {
            font-size: 1.2rem;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default CandidateCard;
