import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';

const SearchAndFilter = ({ 
  searchQuery, 
  setSearchQuery, 
  sortBy, 
  setSortBy, 
  filterStatus, 
  setFilterStatus 
}) => {
  const { candidates } = useStore();
  return (
    <motion.div
      className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="search-section">
        <div className="relative max-w-md mx-auto">
          <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            placeholder="Search candidates by name, email, or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-10 pr-10"
          />
          {searchQuery && (
            <motion.button
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              onClick={() => setSearchQuery('')}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              ✕
            </motion.button>
          )}
        </div>
      </div>

      <div className="flex justify-between items-center flex-wrap gap-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">📊 Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input min-w-[200px]"
          >
            <option value="score">Score (Highest First)</option>
            <option value="name">Name (A-Z)</option>
            <option value="date">Date (Newest First)</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700">🎯 Filter by status:</label>
          <div className="flex gap-2 flex-wrap">
            <motion.button
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                filterStatus === 'all' 
                  ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setFilterStatus('all')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              All ({candidates.length})
            </motion.button>
            <motion.button
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                filterStatus === 'completed' 
                  ? 'bg-green-100 text-green-700 border border-green-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setFilterStatus('completed')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Completed ({candidates.filter(c => c.status === 'completed').length})
            </motion.button>
            <motion.button
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                filterStatus === 'in-progress' 
                  ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setFilterStatus('in-progress')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              In Progress ({candidates.filter(c => c.status === 'in-progress').length})
            </motion.button>
            <motion.button
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                filterStatus === 'pending' 
                  ? 'bg-red-100 text-red-700 border border-red-200' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              onClick={() => setFilterStatus('pending')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Pending ({candidates.filter(c => c.status === 'pending').length})
            </motion.button>
          </div>
        </div>
      </div>

      <style jsx>{`
        .search-filter-container {
          background: var(--white);
          border: 4px solid var(--black);
          border-radius: var(--border-radius);
          padding: 25px;
          box-shadow: var(--shadow);
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .search-section {
          display: flex;
          justify-content: center;
        }

        .search-input-wrapper {
          position: relative;
          width: 100%;
          max-width: 500px;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 15px;
          font-size: 1.2rem;
          z-index: 1;
        }

        .search-input {
          padding-left: 50px;
          padding-right: 40px;
          font-size: 1.1rem;
        }

        .clear-search {
          position: absolute;
          right: 10px;
          background: var(--primary-blue);
          color: var(--white);
          border: 2px solid var(--black);
          border-radius: 50%;
          width: 30px;
          height: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-weight: bold;
          font-size: 0.9rem;
        }

        .filter-section {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
        }

        .filter-group {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .filter-label {
          font-weight: 600;
          color: var(--black);
          font-size: 1rem;
        }

        .doodle-select {
          background: var(--white);
          border: 4px solid var(--black);
          border-radius: var(--border-radius);
          padding: 10px 15px;
          font-family: 'Fredoka', cursive;
          font-size: 1rem;
          color: var(--black);
          box-shadow: var(--shadow);
          cursor: pointer;
          min-width: 200px;
        }

        .doodle-select:focus {
          outline: none;
          box-shadow: var(--shadow-hover);
        }

        .status-filters {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .status-filter {
          background: var(--white);
          border: 3px solid var(--black);
          border-radius: var(--border-radius);
          padding: 8px 16px;
          font-family: 'Fredoka', cursive;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--black);
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }

        .status-filter:hover {
          box-shadow: var(--shadow);
          transform: translateY(-2px);
        }

        .status-filter.active {
          background: var(--primary-blue);
          color: var(--white);
          transform: rotate(-1deg);
        }

        .status-filter.completed.active {
          background: #4ECDC4;
        }

        .status-filter.in-progress.active {
          background: #FFE66D;
          color: var(--black);
        }

        .status-filter.pending.active {
          background: #FF6B6B;
        }

        @media (max-width: 768px) {
          .filter-section {
            flex-direction: column;
            align-items: stretch;
          }

          .filter-group {
            align-items: center;
            text-align: center;
          }

          .status-filters {
            justify-content: center;
          }

          .status-filter {
            flex: 1;
            min-width: 0;
          }

          .search-input {
            font-size: 1rem;
          }
        }

        @media (max-width: 480px) {
          .status-filters {
            flex-direction: column;
          }

          .status-filter {
            width: 100%;
          }
        }
      `}</style>
    </motion.div>
  );
};

export default SearchAndFilter;
