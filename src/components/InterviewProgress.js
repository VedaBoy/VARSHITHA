import React from 'react';
import { motion } from 'framer-motion';

const InterviewProgress = ({ candidate }) => {
  const totalQuestions = 10; // Based on the questions array in ChatInterface
  const completedQuestions = candidate?.currentQuestionIndex || 0;
  const progressPercentage = (completedQuestions / totalQuestions) * 100;

  const getProgressColor = () => {
    if (progressPercentage < 30) return '#FF6B6B';
    if (progressPercentage < 70) return '#FFE66D';
    return '#4ECDC4';
  };

  const getMotivationalMessage = () => {
    if (progressPercentage < 20) return "🚀 Let's get started!";
    if (progressPercentage < 40) return "💪 You're doing great!";
    if (progressPercentage < 60) return "🎯 Keep it up!";
    if (progressPercentage < 80) return "🔥 Almost there!";
    if (progressPercentage < 100) return "⭐ Final stretch!";
    return "🎉 Interview complete!";
  };

  if (!candidate || candidate.status !== 'in-progress') {
    return null;
  }

  return (
    <motion.div
      className="professional-card"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📊</span>
          <span className="text-lg font-semibold text-gray-900">Interview Progress</span>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-lg px-3 py-1">
          <span className="text-sm font-medium text-blue-700">
            {completedQuestions} / {totalQuestions} Questions
          </span>
        </div>
      </div>

      <div className="progress-bar-container">
        <motion.div
          className="progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${progressPercentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            background: `linear-gradient(45deg, ${getProgressColor()}, ${getProgressColor()}88)`
          }}
        />
        <div className="progress-percentage">
          {Math.round(progressPercentage)}%
        </div>
      </div>

      <motion.div
        className="bg-green-50 border border-green-200 rounded-lg p-3 text-center mt-4"
        key={Math.floor(progressPercentage / 20)}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <span className="text-sm font-medium text-green-700">
          {getMotivationalMessage()}
        </span>
      </motion.div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex justify-between items-center">
          <span className="text-sm font-medium text-gray-600">Status:</span>
          <span className="text-sm font-semibold text-gray-900">
            {candidate.status === 'in-progress' ? 'In Progress' : 'Completed'}
          </span>
        </div>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 flex justify-between items-center">
          <span className="text-sm font-medium text-gray-600">Started:</span>
          <span className="text-sm font-semibold text-gray-900">
            {candidate.startTime ? new Date(candidate.startTime).toLocaleTimeString() : 'N/A'}
          </span>
        </div>
      </div>

      <style jsx>{`
        .progress-container {
          background: var(--white);
          border: 4px solid var(--black);
          border-radius: var(--border-radius);
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: var(--shadow);
        }

        .progress-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 15px;
        }

        .progress-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Comic Neue', cursive;
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--primary-blue);
        }

        .progress-icon {
          font-size: 1.5rem;
        }

        .progress-stats {
          background: var(--soft-yellow);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 8px 16px;
          font-weight: 600;
        }

        .question-count {
          color: var(--black);
        }

        .progress-bar-container {
          position: relative;
          background: var(--light-blue);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          height: 25px;
          margin: 15px 0;
          overflow: hidden;
        }

        .progress-bar {
          height: 100%;
          border-radius: calc(var(--border-radius) - 3px);
          position: relative;
          transition: width 0.5s ease;
        }

        .progress-bar::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%);
          animation: shimmer 2s infinite;
        }

        .progress-percentage {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          font-weight: 700;
          color: var(--black);
          text-shadow: 1px 1px 0px var(--white);
          font-size: 0.9rem;
        }

        .progress-message {
          text-align: center;
          font-family: 'Fredoka', cursive;
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--primary-blue);
          margin: 15px 0;
          padding: 10px;
          background: var(--soft-green);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
        }

        .progress-details {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-top: 15px;
        }

        .detail-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--soft-pink);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 10px 15px;
        }

        .detail-label {
          font-weight: 600;
          color: var(--black);
        }

        .detail-value {
          font-weight: 500;
          color: var(--primary-blue);
        }

        @media (max-width: 768px) {
          .progress-header {
            flex-direction: column;
            gap: 10px;
            text-align: center;
          }

          .progress-details {
            grid-template-columns: 1fr;
          }
        }

        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </motion.div>
  );
};

export default InterviewProgress;
