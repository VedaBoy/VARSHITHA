import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // App state
      activeTab: 'interviewee',
      setActiveTab: (tab) => set({ activeTab: tab }),

      // Candidates data
      candidates: [],
      currentCandidate: null,
      interviewInProgress: false,

      // Add new candidate
      addCandidate: (candidate) => {
        const newCandidate = {
          ...candidate,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          status: 'pending',
          score: 0,
          summary: '',
          chatHistory: [],
          currentQuestionIndex: 0,
          timeSpent: 0,
          resumeData: null
        };
        
        set((state) => ({
          candidates: [...state.candidates, newCandidate],
          currentCandidate: newCandidate
        }));
        
        return newCandidate.id;
      },

      // Update candidate
      updateCandidate: (candidateId, updates) => {
        set((state) => ({
          candidates: state.candidates.map(candidate =>
            candidate.id === candidateId
              ? { ...candidate, ...updates }
              : candidate
          ),
          currentCandidate: state.currentCandidate?.id === candidateId
            ? { ...state.currentCandidate, ...updates }
            : state.currentCandidate
        }));
      },

      // Set current candidate
      setCurrentCandidate: (candidateId) => {
        const candidate = get().candidates.find(c => c.id === candidateId);
        set({ currentCandidate: candidate });
      },

      // Start interview
      startInterview: (candidateId) => {
        set({
          currentCandidate: get().candidates.find(c => c.id === candidateId),
          interviewInProgress: true,
          activeTab: 'interviewee'
        });
      },

      // End interview
      endInterview: () => {
        const { currentCandidate } = get();
        if (currentCandidate) {
          const updatedCandidate = {
            ...currentCandidate,
            status: 'completed',
            completedAt: new Date().toISOString()
          };
          
          set((state) => ({
            candidates: state.candidates.map(candidate =>
              candidate.id === currentCandidate.id ? updatedCandidate : candidate
            ),
            currentCandidate: null,
            interviewInProgress: false
          }));
        }
      },

      // Add chat message
      addChatMessage: (candidateId, message) => {
        const newMessage = {
          id: Date.now().toString(),
          timestamp: new Date().toISOString(),
          ...message
        };

        set((state) => {
          const updatedCandidates = state.candidates.map(candidate => {
            if (candidate.id === candidateId) {
              return {
                ...candidate,
                chatHistory: [...candidate.chatHistory, newMessage]
              };
            }
            return candidate;
          });

          const updatedCurrentCandidate = state.currentCandidate?.id === candidateId
            ? {
                ...state.currentCandidate,
                chatHistory: [...state.currentCandidate.chatHistory, newMessage]
              }
            : state.currentCandidate;

          return {
            candidates: updatedCandidates,
            currentCandidate: updatedCurrentCandidate
          };
        });
      },

      // Update interview progress
      updateInterviewProgress: (candidateId, progress) => {
        set((state) => {
          const updatedCandidates = state.candidates.map(candidate => {
            if (candidate.id === candidateId) {
              return {
                ...candidate,
                ...progress
              };
            }
            return candidate;
          });

          const updatedCurrentCandidate = state.currentCandidate?.id === candidateId
            ? { ...state.currentCandidate, ...progress }
            : state.currentCandidate;

          return {
            candidates: updatedCandidates,
            currentCandidate: updatedCurrentCandidate
          };
        });
      },

      // Delete candidate
      deleteCandidate: (candidateId) => {
        set((state) => ({
          candidates: state.candidates.filter(candidate => candidate.id !== candidateId),
          currentCandidate: state.currentCandidate?.id === candidateId ? null : state.currentCandidate,
          interviewInProgress: state.currentCandidate?.id === candidateId ? false : state.interviewInProgress
        }));
      },

      // Load from storage (for persistence)
      loadFromStorage: () => {
        try {
          const stored = localStorage.getItem('interview-assistant-storage');
          if (stored) {
            const parsed = JSON.parse(stored);
            if (parsed.state) {
              set(parsed.state);
            }
          }
        } catch (error) {
          console.error('Failed to load from storage:', error);
        }
      },

      // Clear all data
      clearAllData: () => {
        set({
          candidates: [],
          currentCandidate: null,
          interviewInProgress: false,
          activeTab: 'interviewee'
        });
      },

      // Get candidates sorted by score
      getCandidatesSortedByScore: () => {
        return get().candidates
          .filter(candidate => candidate.status === 'completed')
          .sort((a, b) => (b.score || 0) - (a.score || 0));
      },

      // Get candidate by ID
      getCandidateById: (candidateId) => {
        return get().candidates.find(candidate => candidate.id === candidateId);
      },

      // Search candidates
      searchCandidates: (query) => {
        const candidates = get().candidates;
        if (!query.trim()) return candidates;
        
        const lowercaseQuery = query.toLowerCase();
        return candidates.filter(candidate =>
          candidate.name?.toLowerCase().includes(lowercaseQuery) ||
          candidate.email?.toLowerCase().includes(lowercaseQuery) ||
          candidate.phone?.toLowerCase().includes(lowercaseQuery)
        );
      }
    }),
    {
      name: 'interview-assistant-storage',
      partialize: (state) => ({
        candidates: state.candidates,
        currentCandidate: state.currentCandidate,
        interviewInProgress: state.interviewInProgress
      })
    }
  )
);

export { useStore };
