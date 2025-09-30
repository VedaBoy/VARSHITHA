import React, { useState, useEffect } from 'react';
import './App.css';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from './store/useStore';
import IntervieweeTab from './components/IntervieweeTab';
import InterviewerTab from './components/InterviewerTab';
import WelcomeBackModal from './components/WelcomeBackModal';

function App() {
  const { 
    activeTab, 
    setActiveTab, 
    candidates, 
    currentCandidate, 
    interviewInProgress,
    loadFromStorage 
  } = useStore();
  
  const [showWelcomeBack, setShowWelcomeBack] = useState(false);

  useEffect(() => {
    // Load data from localStorage on app start
    loadFromStorage();
    
    // Check if there's an unfinished session
    const hasUnfinishedSession = interviewInProgress && currentCandidate;
    if (hasUnfinishedSession) {
      setShowWelcomeBack(true);
    }
  }, [loadFromStorage, interviewInProgress, currentCandidate]);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleWelcomeBackClose = () => {
    setShowWelcomeBack(false);
  };

  return (
    <div className="app">
      <motion.header 
        className="app-header"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
      >
        <div className="header-content">
          <motion.h1 
            className="app-title"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            🎯 AI Interview Assistant
          </motion.h1>
          <div className="doodle-decoration">
            <span className="doodle-arrow">↗️</span>
            <span className="doodle-star">⭐</span>
            <span className="doodle-check">✅</span>
          </div>
        </div>
      </motion.header>

      <motion.nav 
        className="tab-navigation"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <motion.button
          className={`tab-button ${activeTab === 'interviewee' ? 'active' : ''}`}
          onClick={() => handleTabChange('interviewee')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <span className="tab-icon">👤</span>
          <span className="tab-label">Interviewee</span>
        </motion.button>
        
        <motion.button
          className={`tab-button ${activeTab === 'interviewer' ? 'active' : ''}`}
          onClick={() => handleTabChange('interviewer')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          <span className="tab-icon">📊</span>
          <span className="tab-label">Interviewer</span>
        </motion.button>
      </motion.nav>

      <motion.main 
        className="app-main"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <AnimatePresence mode="wait">
          {activeTab === 'interviewee' ? (
            <motion.div
              key="interviewee"
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 300, opacity: 0 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
            >
              <IntervieweeTab />
            </motion.div>
          ) : (
            <motion.div
              key="interviewer"
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ duration: 0.4, type: "spring", bounce: 0.2 }}
            >
              <InterviewerTab />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.main>

      <AnimatePresence>
        {showWelcomeBack && (
          <WelcomeBackModal onClose={handleWelcomeBackClose} />
        )}
      </AnimatePresence>

      {/* Doodle decorations around the app */}
      <div className="doodle-background">
        <div className="floating-doodle doodle-1">💡</div>
        <div className="floating-doodle doodle-2">🎨</div>
        <div className="floating-doodle doodle-3">🚀</div>
        <div className="floating-doodle doodle-4">📝</div>
        <div className="floating-doodle doodle-5">🎯</div>
      </div>
    </div>
  );
}

export default App;
