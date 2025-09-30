import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';

const WelcomeBackModal = ({ onClose }) => {
  const { currentCandidate, startInterview, endInterview } = useStore();

  const handleResumeInterview = () => {
    if (currentCandidate) {
      startInterview(currentCandidate.id);
    }
    onClose();
  };

  const handleStartFresh = () => {
    endInterview();
    onClose();
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return 'N/A';
    return new Date(timestamp).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDuration = (milliseconds) => {
    if (!milliseconds) return 'N/A';
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content welcome-back-modal"
          initial={{ scale: 0.8, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0, y: 50 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>

          <div className="welcome-content">
            <motion.div
              className="welcome-icon"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 300 }}
            >
              🎉
            </motion.div>

            <motion.h2
              className="welcome-title"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Welcome Back!
            </motion.h2>

            <motion.p
              className="welcome-message"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              We found an unfinished interview session. You can continue where you left off or start fresh.
            </motion.p>

            {currentCandidate && (
              <motion.div
                className="session-info"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="info-card">
                  <div className="candidate-info">
                    <h3>👤 {currentCandidate.name || 'Anonymous Candidate'}</h3>
                    <div className="session-details">
                      <div className="detail-item">
                        <span className="detail-label">Started:</span>
                        <span className="detail-value">{formatTime(currentCandidate.startTime)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Time Spent:</span>
                        <span className="detail-value">{formatDuration(currentCandidate.timeSpent)}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Questions:</span>
                        <span className="detail-value">
                          {currentCandidate.currentQuestionIndex || 0} / 10
                        </span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Status:</span>
                        <span className="detail-value status-value">
                          {currentCandidate.status.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {currentCandidate.status === 'in-progress' && (
                    <div className="progress-indicator">
                      <div className="progress-bar-container">
                        <div 
                          className="progress-bar"
                          style={{ 
                            width: `${((currentCandidate.currentQuestionIndex || 0) / 10) * 100}%`
                          }}
                        />
                      </div>
                      <div className="progress-text">
                        {Math.round(((currentCandidate.currentQuestionIndex || 0) / 10) * 100)}% Complete
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            <motion.div
              className="welcome-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <motion.button
                className="doodle-button primary"
                onClick={handleResumeInterview}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="button-icon">🔄</span>
                Continue Interview
              </motion.button>

              <motion.button
                className="doodle-button secondary"
                onClick={handleStartFresh}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="button-icon">🆕</span>
                Start Fresh
              </motion.button>
            </motion.div>

            <motion.div
              className="welcome-tip"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div className="tip-icon">💡</div>
              <p>Your progress is automatically saved, so you can safely close and reopen anytime!</p>
            </motion.div>
          </div>

          <style jsx>{`
            .welcome-back-modal {
              max-width: 600px;
              width: 90%;
              max-height: 90vh;
              overflow-y: auto;
            }

            .welcome-content {
              text-align: center;
              padding: 20px 0;
            }

            .welcome-icon {
              font-size: 4rem;
              margin-bottom: 20px;
              animation: bounce 2s infinite;
            }

            @keyframes bounce {
              0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
              }
              40% {
                transform: translateY(-10px);
              }
              60% {
                transform: translateY(-5px);
              }
            }

            .welcome-title {
              font-family: 'Comic Neue', cursive;
              font-size: 2.5rem;
              font-weight: 700;
              color: var(--primary-blue);
              text-shadow: 2px 2px 0px var(--black);
              margin-bottom: 15px;
              transform: rotate(-1deg);
            }

            .welcome-message {
              font-size: 1.2rem;
              color: var(--black);
              margin-bottom: 30px;
              line-height: 1.5;
            }

            .session-info {
              margin-bottom: 30px;
            }

            .info-card {
              background: var(--soft-yellow);
              border: 4px solid var(--black);
              border-radius: var(--border-radius);
              padding: 20px;
              text-align: left;
            }

            .candidate-info h3 {
              font-family: 'Comic Neue', cursive;
              font-size: 1.5rem;
              font-weight: 700;
              color: var(--primary-blue);
              margin-bottom: 15px;
              transform: rotate(-1deg);
            }

            .session-details {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              gap: 10px;
            }

            .detail-item {
              display: flex;
              justify-content: space-between;
              align-items: center;
              background: var(--white);
              border: 3px solid var(--black);
              border-radius: var(--border-radius);
              padding: 8px 12px;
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

            .status-value {
              background: var(--primary-blue);
              color: var(--white);
              padding: 2px 8px;
              border-radius: 12px;
              font-size: 0.8rem;
              font-weight: 600;
            }

            .progress-indicator {
              margin-top: 15px;
            }

            .progress-bar-container {
              background: var(--white);
              border: 3px solid var(--black);
              border-radius: var(--border-radius);
              height: 15px;
              overflow: hidden;
              margin-bottom: 8px;
            }

            .progress-bar {
              background: linear-gradient(45deg, var(--primary-blue), #4A69FF);
              height: 100%;
              transition: width 0.5s ease;
              border-radius: calc(var(--border-radius) - 3px);
            }

            .progress-text {
              text-align: center;
              font-weight: 600;
              color: var(--primary-blue);
              font-size: 0.9rem;
            }

            .welcome-actions {
              display: flex;
              gap: 15px;
              justify-content: center;
              margin-bottom: 30px;
              flex-wrap: wrap;
            }

            .doodle-button.primary {
              background: var(--primary-blue);
              color: var(--white);
            }

            .doodle-button.secondary {
              background: var(--white);
              color: var(--black);
            }

            .button-icon {
              margin-right: 8px;
              font-size: 1.1rem;
            }

            .welcome-tip {
              background: var(--soft-green);
              border: 3px solid var(--black);
              border-radius: var(--border-radius);
              padding: 15px;
              display: flex;
              align-items: center;
              gap: 10px;
            }

            .tip-icon {
              font-size: 1.5rem;
              flex-shrink: 0;
            }

            .welcome-tip p {
              margin: 0;
              font-size: 0.95rem;
              color: var(--black);
              line-height: 1.4;
            }

            @media (max-width: 768px) {
              .welcome-title {
                font-size: 2rem;
              }

              .welcome-message {
                font-size: 1.1rem;
              }

              .session-details {
                grid-template-columns: 1fr;
              }

              .welcome-actions {
                flex-direction: column;
                align-items: center;
              }

              .doodle-button {
                width: 100%;
                max-width: 250px;
              }

              .welcome-tip {
                flex-direction: column;
                text-align: center;
                gap: 8px;
              }
            }
          `}</style>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default WelcomeBackModal;
