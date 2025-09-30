import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

const CandidateDetail = ({ candidate, onBack }) => {
  const { startInterview, deleteCandidate } = useStore();

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleString('en-US', {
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
    return `${minutes} minutes ${seconds} seconds`;
  };

  const getScoreColor = (score) => {
    if (score >= 80) return '#4ECDC4';
    if (score >= 60) return '#FFE66D';
    return '#FF6B6B';
  };

  const handleContinueInterview = () => {
    startInterview(candidate.id);
    onBack();
  };

  const handleDeleteCandidate = () => {
    if (window.confirm('Are you sure you want to delete this candidate? This action cannot be undone.')) {
      deleteCandidate(candidate.id);
      onBack();
    }
  };

  return (
    <motion.div
      className="candidate-detail"
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -300 }}
      transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
    >
      {/* Header */}
      <div className="detail-header">
        <motion.button
          className="back-button"
          onClick={onBack}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          ← Back to List
        </motion.button>
        
        <div className="candidate-title">
          <h2>{candidate.name || 'Anonymous Candidate'}</h2>
          <div className="candidate-meta">
            <span className="status-badge" style={{ backgroundColor: getScoreColor(candidate.score || 0) }}>
              {candidate.status.replace('-', ' ').toUpperCase()}
            </span>
            {candidate.score !== undefined && (
              <span className="score-badge">
                Score: {candidate.score}/100
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="detail-content">
        {/* Candidate Info */}
        <div className="info-section">
          <div className="doodle-card">
            <h3>👤 Candidate Information</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Name:</span>
                <span className="info-value">{candidate.name || 'Not provided'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email:</span>
                <span className="info-value">{candidate.email || 'Not provided'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone:</span>
                <span className="info-value">{candidate.phone || 'Not provided'}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Applied:</span>
                <span className="info-value">{formatTime(candidate.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interview Progress */}
        <div className="progress-section">
          <div className="doodle-card">
            <h3>📊 Interview Progress</h3>
            <div className="progress-grid">
              <div className="progress-item">
                <span className="progress-label">Status:</span>
                <span className="progress-value">{candidate.status}</span>
              </div>
              <div className="progress-item">
                <span className="progress-label">Questions Completed:</span>
                <span className="progress-value">
                  {candidate.currentQuestionIndex || 0} / 10
                </span>
              </div>
              <div className="progress-item">
                <span className="progress-label">Time Spent:</span>
                <span className="progress-value">{formatDuration(candidate.timeSpent)}</span>
              </div>
              <div className="progress-item">
                <span className="progress-label">Started:</span>
                <span className="progress-value">{formatTime(candidate.startTime)}</span>
              </div>
            </div>
            
            {candidate.status === 'in-progress' && (
              <div className="progress-bar-container">
                <div className="progress-label">Overall Progress</div>
                <div className="progress-bar-wrapper">
                  <div 
                    className="progress-bar"
                    style={{ 
                      width: `${((candidate.currentQuestionIndex || 0) / 10) * 100}%`,
                      backgroundColor: getScoreColor(candidate.score || 0)
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chat History */}
        <div className="chat-section">
          <div className="doodle-card">
            <h3>💬 Interview Chat History</h3>
            <div className="chat-history">
              {candidate.chatHistory && candidate.chatHistory.length > 0 ? (
                candidate.chatHistory.map((message, index) => (
                  <motion.div
                    key={message.id || index}
                    className={`chat-message ${message.type}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="message-header">
                      <span className="message-type">
                        {message.type === 'ai' ? '🤖 AI Interviewer' : 
                         message.type === 'user' ? '👤 Candidate' : 
                         '📢 System'}
                      </span>
                      <span className="message-time">
                        {formatTime(message.timestamp)}
                      </span>
                    </div>
                    <div className="message-content">
                      {message.content}
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="no-messages">
                  <div className="no-messages-icon">💬</div>
                  <p>No chat messages yet. Start the interview to see the conversation.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* AI Summary */}
        {candidate.summary && (
          <div className="summary-section">
            <div className="doodle-card">
              <h3>🤖 AI Interview Summary</h3>
              <div className="summary-content">
                <p>{candidate.summary}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="detail-actions">
        {candidate.status === 'pending' && (
          <motion.button
            className="doodle-button"
            onClick={handleContinueInterview}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Interview
          </motion.button>
        )}
        
        {candidate.status === 'in-progress' && (
          <motion.button
            className="doodle-button"
            onClick={handleContinueInterview}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Continue Interview
          </motion.button>
        )}
        
        <motion.button
          className="doodle-button danger"
          onClick={handleDeleteCandidate}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Delete Candidate
        </motion.button>
      </div>

      <style jsx>{`
        .candidate-detail {
          display: flex;
          flex-direction: column;
          gap: 20px;
          height: 100%;
        }

        .detail-header {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 20px;
        }

        .back-button {
          background: var(--white);
          border: 4px solid var(--black);
          border-radius: var(--border-radius);
          padding: 12px 20px;
          font-family: 'Fredoka', cursive;
          font-weight: 600;
          cursor: pointer;
          box-shadow: var(--shadow);
          transition: all 0.3s ease;
        }

        .back-button:hover {
          box-shadow: var(--shadow-hover);
          transform: translateY(-2px);
        }

        .candidate-title {
          flex: 1;
        }

        .candidate-title h2 {
          font-family: 'Comic Neue', cursive;
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary-blue);
          margin-bottom: 10px;
          transform: rotate(-1deg);
        }

        .candidate-meta {
          display: flex;
          gap: 15px;
          align-items: center;
        }

        .status-badge, .score-badge {
          background: var(--primary-blue);
          color: var(--white);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 8px 16px;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .detail-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
          overflow-y: auto;
        }

        .info-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
        }

        .info-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--soft-yellow);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 12px 15px;
        }

        .info-label {
          font-weight: 600;
          color: var(--black);
        }

        .info-value {
          font-weight: 500;
          color: var(--primary-blue);
        }

        .progress-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 15px;
          margin-bottom: 20px;
        }

        .progress-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--soft-green);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 12px 15px;
        }

        .progress-label {
          font-weight: 600;
          color: var(--black);
        }

        .progress-value {
          font-weight: 500;
          color: var(--primary-blue);
        }

        .progress-bar-container {
          margin-top: 15px;
        }

        .progress-bar-wrapper {
          background: var(--white);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          height: 20px;
          overflow: hidden;
          margin-top: 8px;
        }

        .progress-bar {
          height: 100%;
          transition: width 0.5s ease;
          border-radius: calc(var(--border-radius) - 3px);
        }

        .chat-history {
          max-height: 400px;
          overflow-y: auto;
          background: var(--soft-yellow);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 15px;
        }

        .chat-message {
          margin-bottom: 15px;
          padding: 12px 16px;
          border-radius: var(--border-radius);
          border: 3px solid var(--black);
        }

        .chat-message.user {
          background: var(--primary-blue);
          color: var(--white);
          margin-left: 20px;
        }

        .chat-message.ai {
          background: var(--white);
          color: var(--black);
          margin-right: 20px;
        }

        .chat-message.system {
          background: var(--soft-green);
          color: var(--black);
          text-align: center;
          font-style: italic;
          margin: 0 auto;
        }

        .message-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
          font-size: 0.85rem;
          opacity: 0.8;
        }

        .message-type {
          font-weight: 600;
        }

        .message-content {
          line-height: 1.5;
        }

        .no-messages {
          text-align: center;
          padding: 40px 20px;
        }

        .no-messages-icon {
          font-size: 3rem;
          margin-bottom: 15px;
        }

        .no-messages p {
          color: var(--black);
          font-size: 1.1rem;
        }

        .summary-content {
          background: var(--light-blue);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 15px;
        }

        .summary-content p {
          line-height: 1.6;
          color: var(--black);
          margin: 0;
        }

        .detail-actions {
          display: flex;
          gap: 15px;
          justify-content: center;
          padding-top: 20px;
          border-top: 3px solid var(--black);
        }

        @media (max-width: 768px) {
          .detail-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 15px;
          }

          .candidate-title h2 {
            font-size: 1.5rem;
          }

          .candidate-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .info-grid, .progress-grid {
            grid-template-columns: 1fr;
          }

          .detail-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default CandidateDetail;
