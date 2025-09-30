import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

const InterviewTimer = ({ candidate }) => {
  const { updateCandidate } = useStore();
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (candidate?.status === 'in-progress') {
      setIsActive(true);
      // Calculate elapsed time from start
      if (candidate.startTime) {
        const startTime = new Date(candidate.startTime);
        const now = new Date();
        const initialElapsed = now - startTime;
        setElapsedTime(initialElapsed);
      }
    } else {
      setIsActive(false);
    }
  }, [candidate?.status, candidate?.startTime]);

  useEffect(() => {
    let interval = null;
    
    if (isActive) {
      interval = setInterval(() => {
        setElapsedTime(time => {
          const newTime = time + 1000;
          // Update stored time every 30 seconds
          if (newTime % 30000 < 1000) {
            updateCandidate(candidate.id, { timeSpent: newTime });
          }
          return newTime;
        });
      }, 1000);
    } else {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [isActive, candidate?.id, updateCandidate]);

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const getTimeColor = () => {
    const minutes = Math.floor(elapsedTime / 60000);
    if (minutes < 5) return '#4ECDC4'; // Green for early
    if (minutes < 15) return '#FFE66D'; // Yellow for middle
    return '#FF6B6B'; // Red for long
  };

  const getProgressPercentage = () => {
    const minutes = Math.floor(elapsedTime / 60000);
    // Assuming 30 minutes as a typical interview length
    return Math.min((minutes / 30) * 100, 100);
  };

  if (!candidate || candidate.status !== 'in-progress') {
    return null;
  }

  return (
    <motion.div
      className="timer-display"
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="flex items-center justify-center gap-4 mb-4">
        <motion.div
          className="text-2xl"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          ⏱️
        </motion.div>
        
        <div className="text-center">
          <div className="text-sm font-medium text-gray-600 mb-1">Interview Time</div>
          <div 
            className="text-2xl font-bold"
            style={{ color: getTimeColor() }}
          >
            {formatTime(elapsedTime)}
          </div>
        </div>
      </div>

      <div className="timer-progress">
        <div 
          className="progress-bar"
          style={{ 
            width: `${getProgressPercentage()}%`,
            background: `linear-gradient(45deg, ${getTimeColor()}, ${getTimeColor()}88)`
          }}
        />
      </div>

      <div className="timer-tips">
        {elapsedTime < 300000 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="tip"
          >
            💡 Take your time to think through your answers
          </motion.div>
        )}
        
        {elapsedTime > 900000 && elapsedTime < 1800000 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="tip"
          >
            🎯 You're doing great! Keep providing detailed examples
          </motion.div>
        )}
        
        {elapsedTime > 1800000 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="tip"
          >
            ⚡ You're in the final stretch! Make sure to ask questions too
          </motion.div>
        )}
      </div>

      <style jsx>{`
        .timer-display {
          background: var(--soft-pink);
          border: 4px solid var(--black);
          border-radius: var(--border-radius);
          padding: 20px;
          margin-bottom: 20px;
          box-shadow: var(--shadow);
          text-align: center;
        }

        .timer-content {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          margin-bottom: 15px;
        }

        .timer-icon {
          font-size: 2rem;
        }

        .timer-text {
          text-align: left;
        }

        .timer-label {
          font-size: 1rem;
          color: var(--black);
          font-weight: 500;
          margin-bottom: 5px;
        }

        .timer-value {
          font-family: 'Comic Neue', cursive;
          font-size: 2rem;
          font-weight: 700;
          text-shadow: 2px 2px 0px var(--black);
        }

        .timer-progress {
          background: var(--white);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          height: 15px;
          margin: 15px 0;
          overflow: hidden;
          position: relative;
        }

        .progress-bar {
          height: 100%;
          transition: width 0.5s ease;
          border-radius: calc(var(--border-radius) - 3px);
          position: relative;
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

        .timer-tips {
          margin-top: 15px;
        }

        .tip {
          background: var(--white);
          border: 2px solid var(--black);
          border-radius: var(--border-radius);
          padding: 10px 15px;
          margin: 5px 0;
          font-size: 0.9rem;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .timer-content {
            flex-direction: column;
            gap: 10px;
          }
          
          .timer-text {
            text-align: center;
          }
          
          .timer-value {
            font-size: 1.5rem;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default InterviewTimer;
